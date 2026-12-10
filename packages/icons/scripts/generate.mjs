import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { normalizeSvg, toPascalCase, writeGeneratedPackage } from "./generation.mjs";

export const DEFAULT_PAGE_ID = "0:1";
export const BATCH_SIZE = 200;
const RESERVED_NAMES = new Set(["Icon"]);

function descendants(node, parents = []) {
  const lineage = [...parents, node];
  return [
    { node, parents },
    ...(node.children ?? []).flatMap((child) => descendants(child, lineage)),
  ];
}

function unsupportedContent(node) {
  for (const { node: child } of descendants(node)) {
    if (child.type === "TEXT") return `text node ${child.id}`;
    if (child.type === "VIDEO") return `video node ${child.id}`;
    if ((child.fills ?? []).some((fill) => fill.type === "IMAGE")) {
      return `raster fill on node ${child.id}`;
    }
  }
  return null;
}

export function discoverIcons(page) {
  return descendants(page)
    .filter(({ node }) => node.type === "COMPONENT")
    .filter(({ node }) => {
      const width = node.absoluteBoundingBox?.width ?? 0;
      const height = node.absoluteBoundingBox?.height ?? 0;
      return width >= 8 && height >= 8 && width <= 32 && height <= 32;
    })
    .map(({ node, parents }) => {
      const unsupported = unsupportedContent(node);
      if (unsupported) {
        throw new Error(`Unsupported content in ${node.name} (${node.id}): ${unsupported}`);
      }
      const pascalName = toPascalCase(node.name);
      if (!pascalName) throw new Error(`Icon ${node.id} has no usable name`);
      return {
        nodeId: node.id,
        sourceName: node.name,
        canonicalName: RESERVED_NAMES.has(pascalName) ? `${pascalName}Glyph` : pascalName,
        category:
          [...parents]
            .reverse()
            .find((parent) => parent.type === "SECTION" || parent.type === "FRAME")?.name ??
          "general",
      };
    });
}

export function batches(items, size = BATCH_SIZE) {
  if (size < 1 || size > BATCH_SIZE)
    throw new Error(`Batch size must be between 1 and ${BATCH_SIZE}`);
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size),
  );
}

export function retryAfterMilliseconds(value, now = Date.now()) {
  if (!value) return 1_000;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(1_000, seconds * 1_000);
  const date = Date.parse(value);
  return Number.isNaN(date) ? 1_000 : Math.max(1_000, date - now);
}

export async function figmaRequest(
  url,
  {
    token,
    authenticated = true,
    responseType = "json",
    fetchImpl = fetch,
    sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  },
) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetchImpl(url, {
      headers: authenticated ? { "X-Figma-Token": token } : undefined,
    });
    if (response.status === 429) {
      await sleep(retryAfterMilliseconds(response.headers.get("retry-after")));
      continue;
    }
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}: ${await response.text()}`);
    }
    return responseType === "text" ? response.text() : response.json();
  }
  throw new Error(`Figma request remained rate limited: ${url}`);
}

function cachePath(cacheRoot, version, nodeId) {
  const safeVersion = String(version ?? "unknown").replace(/[^A-Za-z0-9._-]/gu, "-");
  return path.join(cacheRoot, safeVersion, `${nodeId.replace(/:/gu, "-")}.svg`);
}

export async function readCachedSvg(cacheRoot, version, nodeId) {
  try {
    return await readFile(cachePath(cacheRoot, version, nodeId), "utf8");
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT")
      return null;
    throw error;
  }
}

async function writeCachedSvg(cacheRoot, version, nodeId, svg) {
  const target = cachePath(cacheRoot, version, nodeId);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, svg);
}

async function previousInventoryCount() {
  try {
    const lock = JSON.parse(
      await readFile(new URL("../source-lock.json", import.meta.url), "utf8"),
    );
    // Only the Stratis icons come from Figma; the extra icons are added afterwards.
    const extras = Array.isArray(lock.extraIcons) ? lock.extraIcons.length : 0;
    return typeof lock.iconCount === "number" ? lock.iconCount - extras : null;
  } catch {
    return null;
  }
}

export async function runGenerator({
  token = process.env.FIGMA_ACCESS_TOKEN,
  fileKey = process.env.FIGMA_FILE_KEY,
  pageId = process.env.FIGMA_PAGE_ID ?? DEFAULT_PAGE_ID,
  cacheRoot = process.env.FIGMA_ICON_CACHE,
  request = figmaRequest,
  minimumInventory = 800,
  priorInventoryCount,
  writePackage = writeGeneratedPackage,
} = {}) {
  if (!token) {
    throw new Error("FIGMA_ACCESS_TOKEN is required and must include file_content:read");
  }
  if (!fileKey) {
    throw new Error(
      "FIGMA_FILE_KEY is required: the key of the Figma file with the Stratis UI Icons " +
        "(the part after /design/ in its URL), usually your own copy of the community file.",
    );
  }
  cacheRoot ??= path.join(os.tmpdir(), "sutlac-icons", fileKey);
  const requestOptions = { token };
  const response = await request(
    `https://api.figma.com/v1/files/${fileKey}/nodes?ids=${encodeURIComponent(pageId)}`,
    requestOptions,
  );
  const pageRecord = response.nodes?.[pageId];
  if (!pageRecord?.document) throw new Error(`Figma page ${pageId} was not returned`);

  const discovered = discoverIcons(pageRecord.document);
  const priorCount = priorInventoryCount ?? (await previousInventoryCount());
  const minimumExpected = Math.max(
    minimumInventory,
    priorCount ? Math.floor(priorCount * 0.95) : 0,
  );
  if (discovered.length < minimumExpected) {
    throw new Error(
      `Suspicious Stratis inventory: expected at least ${minimumExpected} icons, found ${discovered.length}`,
    );
  }

  const version = response.version ?? pageRecord.version ?? "unknown";
  const records = [];
  for (const batch of batches(discovered)) {
    const cached = new Map(
      await Promise.all(
        batch.map(async (icon) => [
          icon.nodeId,
          await readCachedSvg(cacheRoot, version, icon.nodeId),
        ]),
      ),
    );
    const missing = batch.filter((icon) => !cached.get(icon.nodeId));
    if (missing.length > 0) {
      const parameters = new URLSearchParams({
        ids: missing.map((icon) => icon.nodeId).join(","),
        format: "svg",
        contents_only: "true",
        use_absolute_bounds: "true",
        svg_include_id: "false",
        svg_include_node_id: "false",
        svg_simplify_stroke: "true",
      });
      const rendered = await request(
        `https://api.figma.com/v1/images/${fileKey}?${parameters}`,
        requestOptions,
      );
      for (const icon of missing) {
        const url = rendered.images?.[icon.nodeId];
        if (!url) throw new Error(`Figma failed to render ${icon.sourceName} (${icon.nodeId})`);
        const svg = await request(url, {
          ...requestOptions,
          authenticated: false,
          responseType: "text",
        });
        if (!svg.trim().startsWith("<svg")) {
          throw new Error(`Figma returned an invalid SVG for ${icon.sourceName} (${icon.nodeId})`);
        }
        await writeCachedSvg(cacheRoot, version, icon.nodeId, svg);
        cached.set(icon.nodeId, svg);
      }
    }

    for (const icon of batch) {
      const svg = cached.get(icon.nodeId);
      if (!svg) throw new Error(`Missing cached SVG for ${icon.sourceName} (${icon.nodeId})`);
      records.push({ ...icon, ...normalizeSvg(svg, icon.canonicalName) });
    }
  }

  // The file key is not recorded: it identifies a private copy of the Figma file.
  return writePackage(records, {
    source: "figma-rest-api",
    pageId,
    figmaVersion: response.version ?? pageRecord.version ?? null,
    figmaLastModified: response.lastModified ?? pageRecord.lastModified ?? null,
  });
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const icons = await runGenerator();
  console.log(`Generated ${icons.length} Stratis icons.`);
}
