import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { XMLParser } from "fast-xml-parser";
import { optimize } from "svgo";

const ROOT = path.resolve(import.meta.dirname, "..");
const ICONS_DIRECTORY = path.join(ROOT, "src", "icons");
const execFileAsync = promisify(execFile);
const ATTRIBUTE_NAMES = new Map([
  ["class", "className"],
  ["clip-path", "clipPath"],
  ["clip-rule", "clipRule"],
  ["color-interpolation-filters", "colorInterpolationFilters"],
  ["fill-opacity", "fillOpacity"],
  ["fill-rule", "fillRule"],
  ["filter-units", "filterUnits"],
  ["flood-opacity", "floodOpacity"],
  ["stroke-dasharray", "strokeDasharray"],
  ["stroke-dashoffset", "strokeDashoffset"],
  ["stroke-linecap", "strokeLinecap"],
  ["stroke-linejoin", "strokeLinejoin"],
  ["stroke-miterlimit", "strokeMiterlimit"],
  ["stroke-opacity", "strokeOpacity"],
  ["stroke-width", "strokeWidth"],
]);
const DRAWABLE_TAGS = new Set(["circle", "ellipse", "line", "path", "polygon", "polyline", "rect"]);
const ALLOWED_TAGS = new Set([
  ...DRAWABLE_TAGS,
  "clipPath",
  "defs",
  "feBlend",
  "feColorMatrix",
  "feFlood",
  "feGaussianBlur",
  "feOffset",
  "filter",
  "g",
  "mask",
]);

export function toPascalCase(value) {
  return value
    .split(/[\s/_-]+/u)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
    .replace(/^[^A-Za-z]+/u, "");
}

export function toKebabCase(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/gu, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/gu, "$1-$2")
    .replace(/[^A-Za-z0-9]+/gu, "-")
    .replace(/^-|-$/gu, "")
    .toLowerCase();
}

export function categoryFromName(name) {
  const rules = [
    [/^(arrow|chevron|download|upload|logout|trend|sort)/iu, "navigation"],
    [/^(alert|annotation|check|help|information|info|loader|progress|x)/iu, "feedback"],
    [/^(file|folder|save|paperclip|attachment|attatchment)/iu, "files"],
    [/^(user|users|face|finger|pointer|pointing)/iu, "people"],
    [/^(message|mail|email|phone|notification|bell)/iu, "communication"],
    [/^(bar|chart|data|pie|horizontal-chart)/iu, "data"],
    [/^(layout|align|flex|column|grid|indent|space)/iu, "layout"],
    [/^(play|pause|stop|volume|audio|video|media|microphone)/iu, "media"],
    [/^(card|bank|coin|currency|receipt|wallet)/iu, "finance"],
    [/^(code|terminal|browser|git|component|settings|gear|wrench)/iu, "development"],
  ];
  return rules.find(([pattern]) => pattern.test(name))?.[1] ?? "general";
}

function normalizeColor(value) {
  return /^(?:black|#000(?:000)?|rgb\(0[, ]+0[, ]+0\))$/iu.test(value) ? "currentColor" : value;
}

function reactAttributeName(name) {
  return (
    ATTRIBUTE_NAMES.get(name) ?? name.replace(/-([a-z])/gu, (_, letter) => letter.toUpperCase())
  );
}

function parseElement(entry) {
  const tag = Object.keys(entry).find((key) => key !== ":@");
  if (!tag || tag === "#text") return null;
  if (!ALLOWED_TAGS.has(tag) && tag !== "svg") {
    throw new Error(`Unsupported SVG element <${tag}>`);
  }

  const attributes = Object.fromEntries(
    Object.entries(entry[":@"] ?? {})
      .filter(([name]) => !["height", "width", "xmlns", "style", "data-node-id"].includes(name))
      .map(([name, value]) => [reactAttributeName(name), normalizeColor(String(value))]),
  );
  const children = (entry[tag] ?? []).map(parseElement).filter(Boolean);

  if (DRAWABLE_TAGS.has(tag)) {
    const hasStroke = attributes.stroke !== undefined && attributes.stroke !== "none";
    const hasColorFill = attributes.fill === "currentColor";
    if (hasStroke) {
      attributes.stroke = "currentColor";
      if (String(attributes.strokeWidth) === "2") delete attributes.strokeWidth;
      if (attributes.strokeLinecap === "round") delete attributes.strokeLinecap;
      if (attributes.strokeLinejoin === "round") delete attributes.strokeLinejoin;
    } else if (hasColorFill) {
      attributes.stroke = "none";
    }
  }

  return children.length > 0 ? [tag, attributes, children] : [tag, attributes];
}

export function normalizeSvg(svg, slug) {
  const result = optimize(svg, {
    multipass: true,
    plugins: [
      { name: "preset-default", params: { overrides: { cleanupIds: false } } },
      "removeDimensions",
      "convertStyleToAttrs",
      { name: "prefixIds", params: { prefix: slug } },
      { name: "removeAttrs", params: { attrs: ["svg:style", "*:class", "*:data-node-id"] } },
      "sortAttrs",
    ],
  });
  const parser = new XMLParser({
    attributeNamePrefix: "",
    ignoreAttributes: false,
    parseAttributeValue: false,
    preserveOrder: true,
    trimValues: true,
  });
  const parsed = parser.parse(result.data);
  const svgEntry = parsed.find((entry) => entry.svg);
  if (!svgEntry) throw new Error("SVG root was not found");
  const viewBox = svgEntry[":@"]?.viewBox;
  if (!viewBox) throw new Error("SVG is missing a viewBox");
  const nodes = svgEntry.svg.map(parseElement).filter(Boolean);
  if (nodes.length === 0) throw new Error("SVG contains no renderable nodes");
  return { nodes, viewBox: String(viewBox) };
}

export function assignCanonicalNames(records) {
  const groups = new Map();
  for (const record of records) {
    const base = record.canonicalName ?? toPascalCase(record.sourceName);
    const group = groups.get(base) ?? [];
    group.push(record);
    groups.set(base, group);
  }

  return [...groups.entries()].flatMap(([base, group]) => {
    const byHash = new Map();
    for (const record of group.sort((a, b) => String(a.nodeId).localeCompare(String(b.nodeId)))) {
      const existing = byHash.get(record.hash);
      if (existing) continue;
      byHash.set(record.hash, record);
    }
    return [...byHash.values()].map((record, index) => ({
      ...record,
      canonicalName: index === 0 ? base : `${base}Alt${index + 1}`,
    }));
  });
}

function moduleSource(icon) {
  const nodeJson = JSON.stringify(icon.nodes, null, 2).replace(/^/gmu, "");
  return `// Generated from Stratis UI Icons. Do not edit by hand.\nimport { createIcon } from "../icon.js";\n\nexport const ${icon.canonicalName} = createIcon("${icon.canonicalName}", ${nodeJson} as const, "${icon.viewBox}");\n`;
}

export async function writeGeneratedPackage(records, sourceLock) {
  const prepared = records.map((record) => {
    const initialSlug = toKebabCase(record.canonicalName);
    const normalized = record.nodes
      ? record
      : { ...record, ...normalizeSvg(record.svg, initialSlug) };
    const hash = createHash("sha256")
      .update(JSON.stringify([normalized.viewBox, normalized.nodes]))
      .digest("hex");
    return { ...normalized, hash };
  });
  const icons = assignCanonicalNames(prepared)
    .map((icon) => ({ ...icon, slug: toKebabCase(icon.canonicalName) }))
    .sort((a, b) => a.canonicalName.localeCompare(b.canonicalName));

  if (new Set(icons.map((icon) => icon.slug)).size !== icons.length) {
    throw new Error("Generated icon slugs are not unique");
  }

  await rm(ICONS_DIRECTORY, { recursive: true, force: true });
  await mkdir(ICONS_DIRECTORY, { recursive: true });
  await Promise.all(
    icons.map((icon) =>
      writeFile(path.join(ICONS_DIRECTORY, `${icon.slug}.ts`), moduleSource(icon)),
    ),
  );

  const index = [
    'export { Icon, createIcon } from "./icon.js";',
    'export type { IconComponent, IconNode, IconProps } from "./icon.js";',
    ...icons.map((icon) => `export { ${icon.canonicalName} } from "./icons/${icon.slug}.js";`),
    "",
  ].join("\n");
  await writeFile(path.join(ROOT, "src", "index.ts"), index);

  const metadata = icons.map((icon) => ({
    name: icon.canonicalName,
    sourceName: icon.sourceName,
    figmaNodeId: icon.nodeId ?? null,
    category: icon.category ?? categoryFromName(icon.sourceName),
    sourceHash: icon.hash,
  }));
  const metadataSource = `// Generated from Stratis UI Icons. Do not edit by hand.\nexport interface IconMetadata {\n  readonly name: string;\n  readonly sourceName: string;\n  readonly figmaNodeId: string | null;\n  readonly category: string;\n  readonly sourceHash: string;\n}\n\nexport const iconNames = ${JSON.stringify(
    metadata.map((item) => item.name),
    null,
    2,
  )} as const;\n\nexport const iconMetadata = ${JSON.stringify(metadata, null, 2)} as const satisfies readonly IconMetadata[];\n`;
  await writeFile(path.join(ROOT, "src", "metadata.ts"), metadataSource);

  const lock = {
    ...sourceLock,
    fileKey: "WunbdyQX3cZnOzffUBpU5E",
    pageId: "0:1",
    iconCount: icons.length,
    icons: Object.fromEntries(icons.map((icon) => [icon.canonicalName, icon.hash])),
    aggregateHash: createHash("sha256")
      .update(icons.map((icon) => `${icon.canonicalName}:${icon.hash}`).join("\n"))
      .digest("hex"),
  };
  await writeFile(path.join(ROOT, "source-lock.json"), `${JSON.stringify(lock, null, 2)}\n`);
  const formatter = fileURLToPath(
    new URL("../../../node_modules/oxfmt/bin/oxfmt", import.meta.url),
  );
  await execFileAsync(process.execPath, [
    formatter,
    ICONS_DIRECTORY,
    path.join(ROOT, "src", "index.ts"),
    path.join(ROOT, "src", "metadata.ts"),
    path.join(ROOT, "source-lock.json"),
  ]);
  return icons;
}
