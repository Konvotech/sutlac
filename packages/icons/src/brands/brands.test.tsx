// @vitest-environment jsdom
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, render } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it } from "vitest";
import * as stratis from "../index.js";
import { iconMetadata, iconNames } from "../metadata.js";
import * as brands from "./index.js";
import { brandIcons, harnessBrandIcons, serviceBrandIcons, vendorBrandIcons } from "./index.js";

// Paths, not URLs: under jsdom, URL is jsdom's class, which node:fs does not accept.
const brandsDirectory = dirname(fileURLToPath(import.meta.url));
const read = (path: string) => readFileSync(join(brandsDirectory, "..", "..", path), "utf8");
const packageJson = JSON.parse(read("package.json")) as {
  exports: Record<string, { types: string; default: string }>;
  files: string[];
};

const HARNESSES = ["ClaudeCodeIcon", "OpencodeIcon", "ArfIcon"];
const VENDORS = [
  "AnthropicIcon",
  "OpenAIIcon",
  "GeminiIcon",
  "OpenRouterIcon",
  "OllamaIcon",
  "XaiIcon",
  "DeepSeekIcon",
  "MistralIcon",
  "MetaIcon",
  "QwenIcon",
];
const SERVICES = ["GitHubIcon"];
const LICENSES = ["MIT", "CC0-1.0", "LicenseRef-Konvotech"];

const brandFiles = readdirSync(brandsDirectory)
  .filter((file) => file.endsWith(".ts") && file !== "index.ts")
  .map((file) => file.replace(/\.ts$/, ""));

afterEach(cleanup);

function fills(svg: SVGSVGElement): string[] {
  return [...svg.querySelectorAll("path")].map((path) => path.getAttribute("fill") ?? "");
}

describe("brand icons", () => {
  it("exports the harness, vendor and service logos", () => {
    expect(harnessBrandIcons.map((icon) => icon.displayName)).toEqual(HARNESSES);
    expect(vendorBrandIcons.map((icon) => icon.displayName)).toEqual(VENDORS);
    expect(serviceBrandIcons.map((icon) => icon.displayName)).toEqual(SERVICES);
    expect(brandIcons).toEqual([...harnessBrandIcons, ...vendorBrandIcons, ...serviceBrandIcons]);
    for (const icon of brandIcons) {
      expect(brands[icon.displayName as keyof typeof brands], icon.displayName).toBe(icon);
    }
    expect(new Set(brandIcons.map((icon) => icon.id)).size).toBe(brandIcons.length);
  });

  it("has one deep-importable module per icon, named after its id", async () => {
    expect(brandFiles.filter((file) => file !== "create-brand-icon").sort()).toEqual(
      brandIcons.map((icon) => icon.id).sort(),
    );
    for (const icon of brandIcons) {
      const deep = (await import(
        /* @vite-ignore */ join(brandsDirectory, `${icon.id}.ts`)
      )) as Record<string, unknown>;
      expect(deep[icon.displayName!], icon.id).toBe(icon);
    }
  });

  it("is a separate set from the Stratis icons", () => {
    for (const icon of brandIcons) {
      expect(stratis).not.toHaveProperty(icon.displayName!);
      expect(iconNames).not.toContain(icon.displayName);
      expect(iconMetadata.map((entry) => entry.name)).not.toContain(icon.displayName);
    }
  });

  it("is published as @konvotech/sutlac-icons/brands and /brands/*", () => {
    expect(packageJson.exports["./brands"]).toEqual({
      types: "./dist/brands/index.d.ts",
      default: "./dist/brands/index.js",
    });
    expect(packageJson.exports["./brands/*"]).toEqual({
      types: "./dist/brands/*.d.ts",
      default: "./dist/brands/*.js",
    });
    expect(packageJson.files).toContain("brands/SOURCES.md");
  });

  it("records each icon's source and licence", () => {
    const sources = read("brands/SOURCES.md");
    const notice = read("NOTICE");
    for (const icon of brandIcons) {
      expect(LICENSES, icon.id).toContain(icon.source.license);
      expect(icon.source.url, icon.id).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\//);
      expect(sources).toContain(`| \`${icon.displayName}\``);
      expect(sources).toContain(icon.source.url);
      expect(notice).toContain(icon.displayName);
    }
  });

  it.each(brandIcons.map((icon) => [icon.displayName!, icon] as const))(
    "%s renders with the shared icon props",
    (_, BrandIcon) => {
      const ref = React.createRef<SVGSVGElement>();
      const view = render(
        <BrandIcon ref={ref} size={20} className="brand" title={BrandIcon.label} data-x="1" />,
      );
      const svg = view.container.querySelector("svg")!;

      expect(ref.current).toBe(svg);
      expect(svg.getAttribute("width")).toBe("20");
      expect(svg.getAttribute("height")).toBe("20");
      expect(svg.getAttribute("stroke")).toBe("none");
      expect(svg.getAttribute("data-brand-icon")).toBe(BrandIcon.id);
      expect(svg.getAttribute("data-x")).toBe("1");
      expect(svg.classList).toContain("brand");
      expect(svg.getAttribute("role")).toBe("img");
      expect(svg.querySelector("title")?.textContent).toBe(BrandIcon.label);
      expect(svg.querySelectorAll("path").length).toBeGreaterThan(0);
      expect(svg.getAttribute("viewBox")).toMatch(/^-?[\d.]+ -?[\d.]+ [\d.]+ [\d.]+$/);
    },
  );

  it("draws colour marks in their brand colours and the others in currentColor", () => {
    for (const BrandIcon of brandIcons) {
      const view = render(<BrandIcon />);
      const svg = view.container.querySelector("svg")!;
      const used = fills(svg);
      if (BrandIcon.brandColor === null) {
        expect(new Set(used), BrandIcon.id).toEqual(new Set(["currentColor"]));
      } else {
        expect(used, BrandIcon.id).not.toContain("currentColor");
        expect(svg.innerHTML.toLowerCase(), BrandIcon.id).toContain(
          BrandIcon.brandColor.toLowerCase(),
        );
      }
      view.unmount();
    }
    expect(brandIcons.filter((icon) => icon.brandColor).map((icon) => icon.id)).toEqual([
      "claude-code",
      "gemini",
      "deepseek",
      "mistral",
      "meta",
      "qwen",
    ]);
    expect(brands.ClaudeCodeIcon.brandColor).toBe("#d97757");
  });

  it("draws every mark in currentColor with mono", () => {
    for (const BrandIcon of brandIcons) {
      const view = render(<BrandIcon mono color="red" />);
      const svg = view.container.querySelector("svg")!;
      expect(new Set(fills(svg)), BrandIcon.id).toEqual(new Set(["currentColor"]));
      expect(svg.innerHTML, BrandIcon.id).not.toContain("url(#");
      expect(svg.querySelector("linearGradient, radialGradient"), BrandIcon.id).toBeNull();
      expect(svg.getAttribute("color")).toBe("red");
      view.unmount();
    }
  });

  it("gives each rendered gradient a unique id that its fills reference", () => {
    const view = render(
      <>
        <brands.GeminiIcon />
        <brands.GeminiIcon />
        <brands.MetaIcon />
      </>,
    );
    const ids = [...view.container.querySelectorAll("[id]")].map((element) => element.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    for (const svg of view.container.querySelectorAll("svg")) {
      const local = new Set([...svg.querySelectorAll("[id]")].map((element) => element.id));
      const references = [...svg.innerHTML.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1]);
      expect(references.length).toBeGreaterThan(0);
      expect(references.every((reference) => local.has(reference!))).toBe(true);
    }
  });

  it("is aria-hidden without a label", () => {
    const view = render(<brands.OpenAIIcon />);
    expect(view.container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });
});
