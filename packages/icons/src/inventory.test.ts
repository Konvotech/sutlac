import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { iconMetadata, iconNames } from "./metadata.js";

const iconDirectory = fileURLToPath(new URL("./icons", import.meta.url));
const indexSource = readFileSync(new URL("./index.ts", import.meta.url), "utf8");
const sourceLock = JSON.parse(
  readFileSync(new URL("../source-lock.json", import.meta.url), "utf8"),
);

describe("generated icon inventory", () => {
  it("has unique exports and matching metadata", () => {
    const files = readdirSync(iconDirectory).filter((file) => file.endsWith(".ts"));
    expect(iconNames.length).toBeGreaterThanOrEqual(800);
    expect(new Set(iconNames).size).toBe(iconNames.length);
    expect([...iconNames]).toEqual([...iconNames].sort((a, b) => a.localeCompare(b)));
    expect(iconMetadata).toHaveLength(iconNames.length);
    expect(files).toHaveLength(iconNames.length);
    expect(sourceLock.iconCount).toBe(iconNames.length);
    expect(Object.keys(sourceLock.icons)).toHaveLength(iconNames.length);
    for (const metadata of iconMetadata) {
      expect(sourceLock.icons[metadata.name]).toBe(metadata.sourceHash);
      expect(indexSource).toContain(`export { ${metadata.name} }`);
    }
  });

  it("contains normalized, editor-free generated modules", () => {
    for (const file of readdirSync(iconDirectory).filter((entry) => entry.endsWith(".ts"))) {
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
});
