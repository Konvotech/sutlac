import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// Package-level rules that keep the published output usable from node_modules.

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const srcRoot = join(packageRoot, "src");
const packageJson = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8")) as {
  exports: Record<string, unknown>;
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
  peerDependenciesMeta: Record<string, { optional?: boolean }>;
  files: string[];
};

const COMPONENTS = [
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "attachment",
  "avatar",
  "badge",
  "brand-icon",
  "breadcrumb",
  "bubble",
  "button",
  "button-group",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "code-block",
  "collapsible",
  "combobox",
  "command",
  "confirm-dialog",
  "context-menu",
  "copy-value",
  "description-list",
  "dialog",
  "direction",
  "drawer",
  "dropdown-menu",
  "empty",
  "error-state",
  "field",
  "file-button",
  "form-field",
  "full-page-spinner",
  "hover-card",
  "input",
  "input-group",
  "input-otp",
  "item",
  "kbd",
  "label",
  "marker",
  "menubar",
  "message",
  "message-scroller",
  "model-picker",
  "native-select",
  "navigation-menu",
  "page",
  "pagination",
  "popover",
  "profile-avatar",
  "progress",
  "prompt-dialog",
  "questionnaire",
  "radio-group",
  "range-pagination",
  "resizable",
  "responsive-picker",
  "scroll-area",
  "search-field",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "status-glyph",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toggle",
  "toggle-group",
  "tooltip",
  "trace",
  "typing-indicator",
];

function files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

const sources = files(srcRoot)
  .filter((path) => [".ts", ".tsx"].includes(extname(path)) && !/\.test\.tsx?$/.test(path))
  .map((path) => ({
    file: relative(packageRoot, path).split(sep).join("/"),
    text: readFileSync(path, "utf8"),
  }));

function specifiers(text: string): string[] {
  return [...text.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)].map((match) => match[1]!);
}

describe("@konvotech/sutlac package", () => {
  it("has no app coupling", () => {
    const offending = sources.flatMap(({ file, text }) =>
      specifiers(text)
        .filter((specifier) => /^(@arf\/|next-themes)/.test(specifier))
        .map((specifier) => `${file}: ${specifier}`),
    );
    expect(offending).toEqual([]);
  });

  it("uses relative .js imports inside the package", () => {
    const offending = sources.flatMap(({ file, text }) =>
      specifiers(text)
        .filter(
          (specifier) =>
            specifier.startsWith("@konvotech/sutlac/") ||
            (specifier.startsWith(".") && !specifier.endsWith(".js")),
        )
        .map((specifier) => `${file}: ${specifier}`),
    );
    expect(offending).toEqual([]);
  });

  it("only imports packages it declares", () => {
    const declared = new Set([
      ...Object.keys(packageJson.dependencies),
      ...Object.keys(packageJson.peerDependencies),
    ]);
    const undeclared = sources.flatMap(({ file, text }) =>
      specifiers(text)
        .filter((specifier) => !specifier.startsWith("."))
        .map((specifier) => {
          const parts = specifier.split("/");
          return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]!;
        })
        .filter((name) => !declared.has(name))
        .map((name) => `${file}: ${name}`),
    );
    expect(undeclared).toEqual([]);
  });

  it("exports every component, hook and CSS entry", () => {
    expect(Object.keys(packageJson.exports)).toEqual(
      expect.arrayContaining([
        "./components/*",
        "./hooks/*",
        "./lib/*",
        "./utils",
        "./styles.css",
        "./theme.css",
        "./fonts/inter.css",
      ]),
    );
    const components = sources.filter(({ file }) => file.startsWith("src/components/"));
    expect(components.map(({ file }) => basename(file, extname(file))).sort()).toEqual(COMPONENTS);
    for (const [entry, target] of Object.entries(packageJson.exports)) {
      if (typeof target === "string" && target.endsWith(".css"))
        expect(existsSync(join(packageRoot, target)), entry).toBe(true);
    }
  });

  it("scans the built components from styles.css", () => {
    const css = readFileSync(join(packageRoot, "css", "styles.css"), "utf8");
    expect(css).toMatch(/^@source "\.\.\/dist\/\*\*\/\*\.js";$/m);
    expect(css).toContain('@import "./theme.css";');
  });

  it("imports CSS only from itself and its required peers", () => {
    // shadcn/tailwind.css is vendored as css/shadcn.css, so apps don't need the shadcn CLI.
    expect(packageJson.peerDependencies).not.toHaveProperty("shadcn");
    const required = Object.keys(packageJson.peerDependencies).filter(
      (name) => !packageJson.peerDependenciesMeta[name]?.optional,
    );
    const cssFiles = files(join(packageRoot, "css")).filter((path) => path.endsWith(".css"));
    const imports = cssFiles.flatMap((path) =>
      [...readFileSync(path, "utf8").matchAll(/^@import\s+"([^"]+)"/gm)].map((match) => ({
        file: relative(packageRoot, path).split(sep).join("/"),
        specifier: match[1]!,
      })),
    );
    expect(imports.map(({ specifier }) => specifier)).toContain("./shadcn.css");
    const offending = imports
      .filter(({ specifier }) => !specifier.startsWith("./") && !required.includes(specifier))
      .map(({ file, specifier }) => `${file}: ${specifier}`);
    expect(offending).toEqual([]);
  });

  it("uses baklava's font stack", () => {
    // Non-latin text falls back to the browser's sans-serif, as in baklava, not to system-ui.
    const theme = readFileSync(join(packageRoot, "css", "theme.css"), "utf8");
    expect(theme).toMatch(/^\s+--font-sans: "Inter Variable", sans-serif;$/m);
  });

  it("only defines theme variables that the package uses", () => {
    // App-only tokens (baklava's --diffs-*, --pulse-*, ...) belong in the app's own CSS.
    const theme = readFileSync(join(packageRoot, "css", "theme.css"), "utf8");
    const otherCss = files(join(packageRoot, "css"))
      .filter((path) => path.endsWith(".css") && !path.endsWith("theme.css"))
      .map((path) => readFileSync(path, "utf8"));
    const themeMapping = theme.match(/@theme inline \{[\s\S]*?\n\}/)?.[0] ?? "";
    const defined = new Set(
      [...theme.matchAll(/^\s+(--[\w-]+):/gm)]
        .map((match) => match[1]!)
        // The @theme mapping itself defines Tailwind theme values (bg-primary, rounded-lg, ...).
        .filter((name) => !new RegExp(`^\\s+${name}:`, "m").test(themeMapping)),
    );
    const used = (name: string) =>
      [themeMapping, ...otherCss, ...sources.map(({ text }) => text)].some((text) =>
        text.includes(`var(${name}`),
      );
    expect([...defined].filter((name) => !used(name))).toEqual([]);
  });

  it("ships the licence and third-party notices from the repository root", () => {
    // npm pack always includes LICENSE; THIRD_PARTY_NOTICES.md has to be listed in `files`.
    expect(packageJson.files).toContain("THIRD_PARTY_NOTICES.md");
    for (const name of ["LICENSE", "THIRD_PARTY_NOTICES.md"]) {
      expect(readFileSync(join(packageRoot, name), "utf8"), name).toBe(
        readFileSync(join(packageRoot, "..", "..", name), "utf8"),
      );
    }
    expect(readFileSync(join(packageRoot, "THIRD_PARTY_NOTICES.md"), "utf8")).toContain(
      "Copyright (c) 2023 shadcn",
    );
  });
});
