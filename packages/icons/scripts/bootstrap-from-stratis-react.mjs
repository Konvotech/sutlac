import { execFileSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { normalizeSvg, toKebabCase, writeGeneratedPackage } from "./generation.mjs";

const sourceDirectory = process.argv[2];
if (!sourceDirectory) throw new Error("Pass the upstream stratis-icons-react src/icons directory");

const files = (await readdir(sourceDirectory)).filter((file) => file.endsWith("Icon.tsx"));
const sourceNames = files.map((file) => file.replace(/Icon\.tsx$/u, ""));

function canonicalName(sourceName) {
  if (sourceName === "") return "IconGlyph";
  const duplicate = sourceName.match(/^(.*?)([1-9])$/u);
  if (duplicate && sourceNames.includes(duplicate[1])) {
    return `${duplicate[1]}Alt${Number(duplicate[2]) + 1}`;
  }
  return sourceName;
}

const records = [];
for (const file of files) {
  const source = await readFile(path.join(sourceDirectory, file), "utf8");
  const sourceName = file.replace(/Icon\.tsx$/u, "");
  const name = canonicalName(sourceName);
  const body = source.match(/<svg[\s\S]*?>([\s\S]*?)<\/svg>/u)?.[1];
  if (!body) throw new Error(`Could not extract SVG from ${file}`);
  const xml = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${body
    .replace(/\{color\}/gu, '"currentColor"')
    .replace(/strokeWidth=/gu, "stroke-width=")
    .replace(/strokeLinecap=/gu, "stroke-linecap=")
    .replace(/strokeLinejoin=/gu, "stroke-linejoin=")
    .replace(/fillRule=/gu, "fill-rule=")
    .replace(/clipRule=/gu, "clip-rule=")
    .replace(/clipPath=/gu, "clip-path=")
    .replace(/fillOpacity=/gu, "fill-opacity=")
    .replace(/strokeOpacity=/gu, "stroke-opacity=")}</svg>`;
  const normalized = normalizeSvg(xml, toKebabCase(name));
  records.push({
    canonicalName: name,
    sourceName: toKebabCase(sourceName || "icon"),
    nodeId: null,
    ...normalized,
  });
}

const repositoryRoot = path.resolve(sourceDirectory, "..", "..");
const upstreamCommit = execFileSync("git", ["rev-parse", "HEAD"], {
  cwd: repositoryRoot,
  encoding: "utf8",
}).trim();

const icons = await writeGeneratedPackage(records, {
  source: "stratis-icons-react-bootstrap",
  upstreamRepository: "https://github.com/dkosolap/stratis-icons-react",
  upstreamCommit,
  upstreamVersion: "1.2.1",
  figmaVersion: null,
  figmaLastModified: null,
});
console.log(`Seeded ${icons.length} Stratis icons.`);
