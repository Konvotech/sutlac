import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import * as icons from "./index.js";
import { iconAliases, iconMetadata, iconNames } from "./metadata.js";

const iconDirectory = fileURLToPath(new URL("./icons", import.meta.url));
const indexSource = readFileSync(new URL("./index.ts", import.meta.url), "utf8");
const sourceLock = JSON.parse(
  readFileSync(new URL("../source-lock.json", import.meta.url), "utf8"),
);
const toSlug = (name: string) =>
  name
    .replace(/([a-z0-9])([A-Z])/gu, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/gu, "$1-$2")
    .toLowerCase();
const aliasFiles = new Set(Object.keys(iconAliases).map((name) => `${toSlug(name)}.ts`));
const iconFiles = readdirSync(iconDirectory).filter(
  (file) => file.endsWith(".ts") && !aliasFiles.has(file),
);

// Icons that golem web (and, for Eye, lahmacun) drew locally because @konvotech/sutlac-icons had
// no icon by that name.
const EXTRA_ICONS = [
  "ArrowDown",
  "BarChart",
  "Eye",
  "GitMerge",
  "GitPullRequest",
  "IssueOpen",
  "Zap",
];
const ALIASES = {
  DotsHorizontal: "DotHorizontal",
  FilterLines: "Filter",
  IssueClosed: "CheckContained",
  ListBullet: "List",
  PanelLeft: "LayoutLeft",
  RefreshCw: "ArrowRotateRight01",
  SearchMd: "Search01",
};

describe("generated icon inventory", () => {
  it("has unique exports and matching metadata", () => {
    expect(iconNames.length).toBeGreaterThanOrEqual(800);
    expect(new Set(iconNames).size).toBe(iconNames.length);
    expect([...iconNames]).toEqual([...iconNames].sort((a, b) => a.localeCompare(b)));
    expect(iconMetadata).toHaveLength(iconNames.length);
    expect(iconFiles).toHaveLength(iconNames.length);
    expect(readdirSync(iconDirectory)).toHaveLength(iconNames.length + aliasFiles.size);
    expect(sourceLock.iconCount).toBe(iconNames.length);
    expect(Object.keys(sourceLock.icons)).toHaveLength(iconNames.length);
    for (const metadata of iconMetadata) {
      expect(sourceLock.icons[metadata.name]).toBe(metadata.sourceHash);
      expect(indexSource).toContain(`export { ${metadata.name} }`);
    }
  });

  it("does not record the Figma file key", () => {
    expect(sourceLock).not.toHaveProperty("fileKey");
  });

  it("contains normalized, editor-free generated modules", () => {
    for (const file of iconFiles) {
      const source = readFileSync(new URL(`./icons/${file}`, import.meta.url), "utf8");
      expect(source).not.toMatch(/(?:stroke|fill)["']?\s*:\s*["'](?:black|#000)/iu);
      expect(source).not.toContain("data-node-id");
      const ids = new Set(
        [...source.matchAll(/\b(?:id|"id"):\s*"([^"]+)"/gu)].map((match) => match[1]),
      );
      const references = [...source.matchAll(/url\(#([^)]+)\)/gu)].map((match) => match[1]);
      expect(references.every((reference) => ids.has(reference))).toBe(true);
      expect(source).toMatch(/,\s*"(?:-?\d+(?:\.\d+)?\s+){3}-?\d+(?:\.\d+)?",?\s*\);\s*$/u);
      expect(source).not.toContain("@openai/apps-sdk-ui");
    }
  });

  it("exports the extra icons, marked as not from Stratis UI Icons", () => {
    const extras = iconMetadata.filter((icon) => icon.origin === "extra").map((icon) => icon.name);
    expect(extras).toEqual(EXTRA_ICONS);
    expect(sourceLock.extraIcons).toEqual(EXTRA_ICONS);
    for (const name of EXTRA_ICONS) {
      const icon = icons[name as keyof typeof icons];
      expect(icon, name).toBeTypeOf("object");
      expect((icon as { displayName?: string }).displayName).toBe(name);
      const metadata = iconMetadata.find((entry) => entry.name === name)!;
      expect(metadata.figmaNodeId).toBeNull();
      const source = readFileSync(new URL(`./icons/${toSlug(name)}.ts`, import.meta.url), "utf8");
      expect(source).toContain(`extra-icons/${metadata.sourceName}.svg`);
    }
    expect(iconMetadata.filter((icon) => icon.origin === "stratis")).toHaveLength(
      iconNames.length - EXTRA_ICONS.length,
    );
  });

  it("draws Eye with its outline, which the Stratis EyeOpen export lost", () => {
    const source = (name: string) =>
      readFileSync(new URL(`./icons/${toSlug(name)}.ts`, import.meta.url), "utf8");
    const paths = (name: string) => [...source(name).matchAll(/\bd: "([^"]+)"/gu)].map((m) => m[1]);
    const eye = paths("Eye");
    // The outline, then EyeOpen's pupil.
    expect(eye).toHaveLength(2);
    expect(eye[0]).toMatch(/^M21\.6 12\.03/u);
    expect(eye[1]).toBe(paths("EyeOpen")[0]);
    expect(paths("EyeOpen")).toHaveLength(1);
    expect(iconNames).toContain("Eye");
  });

  it("exports the aliases as the same components, with deep imports", async () => {
    expect(iconAliases).toEqual(ALIASES);
    for (const [alias, target] of Object.entries(ALIASES)) {
      expect(iconNames).not.toContain(alias);
      expect(icons[alias as keyof typeof icons], alias).toBe(icons[target as keyof typeof icons]);
      const deep = (await import(`./icons/${toSlug(alias)}.ts`)) as Record<string, unknown>;
      expect(deep[alias], alias).toBe(icons[target as keyof typeof icons]);
    }
  });
});
