#!/usr/bin/env node
// Regenerates src/icons, src/index.ts, src/metadata.ts and source-lock.json from the Stratis icons
// already committed in src/icons plus extra-icons/, without Figma. Run it after adding, changing
// or removing an extra icon or alias:
//
//   npm run generate:extras -w @konvotech/sutlac-icons
//
// `npm run generate` (from Figma) keeps the extra icons as well.

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";
import { writeGeneratedPackage } from "./generation.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");

// The generated sources are object and array literals; evaluate them without running any imports.
const literal = (source) => vm.runInNewContext(`(${source})`, Object.create(null));

/** The Stratis icons in the generated package, as records for writeGeneratedPackage. */
export async function readCommittedStratisIcons(root = ROOT) {
  const metadataSource = await readFile(path.join(root, "src", "metadata.ts"), "utf8");
  const metadataLiteral = metadataSource.match(
    /export const iconMetadata = (\[[\s\S]*?\]) as const satisfies/u,
  )?.[1];
  if (!metadataLiteral) throw new Error("Could not read iconMetadata from src/metadata.ts");
  const metadata = literal(metadataLiteral).filter((icon) => icon.origin !== "extra");

  const directory = path.join(root, "src", "icons");
  const modules = new Map();
  for (const file of await readdir(directory)) {
    const source = await readFile(path.join(directory, file), "utf8");
    const match = source.match(
      /createIcon\(\s*"(\w+)",\s*(\[[\s\S]*\])\s+as const,\s*"([^"]+)",?\s*\);\s*$/u,
    );
    if (match) modules.set(match[1], { nodes: literal(match[2]), viewBox: match[3] });
  }

  return metadata.map((icon) => {
    const module = modules.get(icon.name);
    if (!module) throw new Error(`No generated module for ${icon.name} in src/icons`);
    return {
      canonicalName: icon.name,
      sourceName: icon.sourceName,
      nodeId: icon.figmaNodeId,
      category: icon.category,
      ...module,
    };
  });
}

/** The provenance fields of source-lock.json, without the ones writeGeneratedPackage computes. */
export async function readSourceLock(root = ROOT) {
  const {
    iconCount: _iconCount,
    extraIcons: _extraIcons,
    icons: _icons,
    aggregateHash: _aggregateHash,
    // Older locks recorded the Figma file key, which identifies a private copy of the file.
    fileKey: _fileKey,
    ...provenance
  } = JSON.parse(await readFile(path.join(root, "source-lock.json"), "utf8"));
  return provenance;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const icons = await writeGeneratedPackage(
    await readCommittedStratisIcons(),
    await readSourceLock(),
  );
  const extras = icons.filter((icon) => icon.origin === "extra").length;
  console.log(`Generated ${icons.length - extras} Stratis icons and ${extras} extra icons.`);
}
