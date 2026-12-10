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
};

const COMPONENTS = [
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "attachment",
  "avatar",
  "badge",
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
  "dialog",
  "direction",
  "drawer",
  "dropdown-menu",
  "empty",
  "error-state",
  "field",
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
  "questionnaire",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toggle",
  "toggle-group",
  "tooltip",
  "trace",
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
});
