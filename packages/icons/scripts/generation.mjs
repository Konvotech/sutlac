import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { XMLParser } from "fast-xml-parser";
import { optimize } from "svgo";

const ROOT = path.resolve(import.meta.dirname, "..");
const ICONS_DIRECTORY = path.join(ROOT, "src", "icons");
/**
 * Icons that are not in the Stratis UI Icons Figma file, kept by every generator run: one SVG per
 * icon (`arrow-down.svg` becomes `ArrowDown`), and `aliases.json`, which maps extra export names
 * to existing icons (`{ "DotsHorizontal": "DotHorizontal" }`). See extra-icons/README.md.
 */
export const EXTRAS_DIRECTORY = path.join(ROOT, "extra-icons");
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
  const origin =
    icon.origin === "extra"
      ? `extra-icons/${icon.sourceName}.svg (not part of Stratis UI Icons)`
      : "Stratis UI Icons";
  return `// Generated from ${origin}. Do not edit by hand.\nimport { createIcon } from "../icon.js";\n\nexport const ${icon.canonicalName} = createIcon("${icon.canonicalName}", ${nodeJson} as const, "${icon.viewBox}");\n`;
}

function aliasSource(alias) {
  return `// Alias of ${alias.target}, generated from extra-icons/aliases.json. Do not edit by hand.\nexport { ${alias.target} as ${alias.name} } from "./${alias.targetSlug}.js";\n`;
}

/**
 * Reads the extra icons and aliases from `directory`. Each `<kebab-name>.svg` becomes an icon
 * named after the file; `aliases.json` maps alias names to icon names.
 */
export async function readExtras(directory = EXTRAS_DIRECTORY) {
  let entries;
  try {
    entries = await readdir(directory);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return { icons: [], aliases: {} };
    }
    throw error;
  }
  const icons = await Promise.all(
    entries
      .filter((file) => file.endsWith(".svg"))
      .sort()
      .map(async (file) => {
        const sourceName = file.slice(0, -".svg".length);
        if (toKebabCase(toPascalCase(sourceName)) !== sourceName) {
          throw new Error(`Extra icon file names must be kebab-case: extra-icons/${file}`);
        }
        return {
          canonicalName: toPascalCase(sourceName),
          sourceName,
          svg: await readFile(path.join(directory, file), "utf8"),
        };
      }),
  );
  const aliases = entries.includes("aliases.json")
    ? JSON.parse(await readFile(path.join(directory, "aliases.json"), "utf8"))
    : {};
  return { icons, aliases };
}

function sourceHash(icon) {
  return createHash("sha256")
    .update(JSON.stringify([icon.viewBox, icon.nodes]))
    .digest("hex");
}

/**
 * Merges the Stratis icons with the extra icons and resolves the aliases. Throws when an extra
 * icon or alias would shadow an icon, so a later Figma update can't silently replace one.
 */
export function mergeExtras(stratisIcons, extras) {
  const names = new Map(stratisIcons.map((icon) => [icon.canonicalName, icon]));
  const extraIcons = extras.icons.map((extra) => {
    if (names.has(extra.canonicalName)) {
      throw new Error(
        `Extra icon ${extra.canonicalName} (extra-icons/${extra.sourceName}.svg) has the same name as a Stratis icon; delete or rename the extra icon.`,
      );
    }
    const normalized = extra.nodes
      ? extra
      : { ...extra, ...normalizeSvg(extra.svg, extra.sourceName) };
    const icon = {
      canonicalName: extra.canonicalName,
      sourceName: extra.sourceName,
      nodeId: null,
      category: categoryFromName(extra.sourceName),
      nodes: normalized.nodes,
      viewBox: normalized.viewBox,
      origin: "extra",
    };
    icon.hash = sourceHash(icon);
    names.set(icon.canonicalName, icon);
    return icon;
  });
  const icons = [...stratisIcons.map((icon) => ({ ...icon, origin: "stratis" })), ...extraIcons]
    .map((icon) => ({ ...icon, slug: toKebabCase(icon.canonicalName) }))
    .sort((a, b) => a.canonicalName.localeCompare(b.canonicalName));

  const aliases = Object.entries(extras.aliases)
    .map(([name, target]) => {
      if (names.has(name)) {
        throw new Error(`Alias ${name} in extra-icons/aliases.json has the same name as an icon.`);
      }
      const icon = names.get(target);
      if (!icon) throw new Error(`Alias ${name} points at ${target}, which is not an icon.`);
      return { name, target, slug: toKebabCase(name), targetSlug: toKebabCase(target) };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const slugs = [...icons, ...aliases].map((entry) => entry.slug);
  if (new Set(slugs).size !== slugs.length) {
    throw new Error("Generated icon slugs are not unique");
  }
  return { icons, aliases };
}

/**
 * Formats the generated files with the repository's oxfmt settings. The repository config ignores
 * src/icons (so `npm run fmt` stays fast), so this runs with a copy that ignores nothing.
 */
async function formatGeneratedFiles() {
  const repositoryRoot = path.resolve(ROOT, "..", "..");
  const formatter = path.join(repositoryRoot, "node_modules", "oxfmt", "bin", "oxfmt");
  const {
    $schema: _schema,
    ignorePatterns: _ignorePatterns,
    ...settings
  } = JSON.parse(await readFile(path.join(repositoryRoot, ".oxfmtrc.json"), "utf8"));
  const configDirectory = await mkdtemp(path.join(os.tmpdir(), "sutlac-icons-oxfmt-"));
  const config = path.join(configDirectory, ".oxfmtrc.json");
  await writeFile(config, JSON.stringify(settings));
  try {
    await execFileAsync(process.execPath, [
      formatter,
      "-c",
      config,
      ICONS_DIRECTORY,
      path.join(ROOT, "src", "index.ts"),
      path.join(ROOT, "src", "metadata.ts"),
      path.join(ROOT, "source-lock.json"),
    ]);
  } finally {
    await rm(configDirectory, { recursive: true, force: true });
  }
}

export async function writeGeneratedPackage(
  records,
  sourceLock,
  { extrasDirectory = EXTRAS_DIRECTORY } = {},
) {
  const prepared = records.map((record) => {
    const initialSlug = toKebabCase(record.canonicalName);
    const normalized = record.nodes
      ? record
      : { ...record, ...normalizeSvg(record.svg, initialSlug) };
    return { ...normalized, hash: sourceHash(normalized) };
  });
  const { icons, aliases } = mergeExtras(
    assignCanonicalNames(prepared),
    await readExtras(extrasDirectory),
  );

  await rm(ICONS_DIRECTORY, { recursive: true, force: true });
  await mkdir(ICONS_DIRECTORY, { recursive: true });
  await Promise.all([
    ...icons.map((icon) =>
      writeFile(path.join(ICONS_DIRECTORY, `${icon.slug}.ts`), moduleSource(icon)),
    ),
    ...aliases.map((alias) =>
      writeFile(path.join(ICONS_DIRECTORY, `${alias.slug}.ts`), aliasSource(alias)),
    ),
  ]);

  const index = [
    'export { Icon, createIcon } from "./icon.js";',
    'export type { IconComponent, IconNode, IconProps } from "./icon.js";',
    ...icons.map((icon) => `export { ${icon.canonicalName} } from "./icons/${icon.slug}.js";`),
    ...(aliases.length > 0
      ? ["// Aliases: other names for the icons above, from extra-icons/aliases.json."]
      : []),
    ...aliases.map(
      (alias) =>
        `export { ${alias.target} as ${alias.name} } from "./icons/${alias.targetSlug}.js";`,
    ),
    "",
  ].join("\n");
  await writeFile(path.join(ROOT, "src", "index.ts"), index);

  const metadata = icons.map((icon) => ({
    name: icon.canonicalName,
    sourceName: icon.sourceName,
    figmaNodeId: icon.nodeId ?? null,
    category: icon.category ?? categoryFromName(icon.sourceName),
    sourceHash: icon.hash,
    origin: icon.origin,
  }));
  const metadataSource = `// Generated from Stratis UI Icons and extra-icons/. Do not edit by hand.\nexport interface IconMetadata {\n  readonly name: string;\n  readonly sourceName: string;\n  readonly figmaNodeId: string | null;\n  readonly category: string;\n  readonly sourceHash: string;\n  /** \`"stratis"\` for Stratis UI Icons, \`"extra"\` for icons drawn for sutlac (extra-icons/). */\n  readonly origin: "stratis" | "extra";\n}\n\nexport const iconNames = ${JSON.stringify(
    metadata.map((item) => item.name),
    null,
    2,
  )} as const;\n\nexport const iconMetadata = ${JSON.stringify(metadata, null, 2)} as const satisfies readonly IconMetadata[];\n\n/** Other export names for icons in \`iconNames\` (alias → icon). */\nexport const iconAliases = ${JSON.stringify(
    Object.fromEntries(aliases.map((alias) => [alias.name, alias.target])),
    null,
    2,
  )} as const satisfies Readonly<Record<string, (typeof iconNames)[number]>>;\n`;
  await writeFile(path.join(ROOT, "src", "metadata.ts"), metadataSource);

  const lock = {
    ...sourceLock,
    iconCount: icons.length,
    extraIcons: icons.filter((icon) => icon.origin === "extra").map((icon) => icon.canonicalName),
    icons: Object.fromEntries(icons.map((icon) => [icon.canonicalName, icon.hash])),
    aggregateHash: createHash("sha256")
      .update(icons.map((icon) => `${icon.canonicalName}:${icon.hash}`).join("\n"))
      .digest("hex"),
  };
  await writeFile(path.join(ROOT, "source-lock.json"), `${JSON.stringify(lock, null, 2)}\n`);
  await formatGeneratedFiles();
  return icons;
}
