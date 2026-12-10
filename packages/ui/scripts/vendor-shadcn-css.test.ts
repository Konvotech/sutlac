import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  installedShadcn,
  vendoredCss,
  vendoredCssProblems,
  // @ts-expect-error The script is plain JavaScript without type declarations.
} from "./vendor-shadcn-css.mjs";

describe("vendored shadcn/tailwind.css", () => {
  it("matches the shadcn version in devDependencies", () => {
    expect(vendoredCssProblems()).toEqual([]);
  });

  it("names the upstream version in its header", () => {
    const installed = installedShadcn();
    expect(vendoredCss(installed)).toContain(`Vendored from shadcn@${installed.version} `);
    expect(vendoredCss(installed).endsWith(installed.css)).toBe(true);
  });

  describe("drift detection", () => {
    let root: string | undefined;
    afterEach(() => {
      if (root) rmSync(root, { recursive: true, force: true });
      root = undefined;
    });

    function fixture({ pinned, installed, vendored }: Record<string, string>) {
      root = mkdtempSync(path.join(tmpdir(), "sutlac-vendor-css-"));
      const shadcn = path.join(root, "node_modules", "shadcn");
      mkdirSync(path.join(shadcn, "dist"), { recursive: true });
      mkdirSync(path.join(root, "css"));
      writeFileSync(
        path.join(shadcn, "package.json"),
        JSON.stringify({
          name: "shadcn",
          version: installed,
          exports: { "./tailwind.css": "./dist/tailwind.css" },
        }),
      );
      writeFileSync(path.join(shadcn, "dist", "tailwind.css"), "@utility a { color: red; }\n");
      writeFileSync(
        path.join(root, "package.json"),
        JSON.stringify({ name: "fixture", devDependencies: { shadcn: pinned } }),
      );
      if (vendored !== undefined) writeFileSync(path.join(root, "css", "shadcn.css"), vendored);
      return root;
    }

    it("accepts an up-to-date copy", () => {
      const dir = fixture({ pinned: "1.0.0", installed: "1.0.0", vendored: "" });
      writeFileSync(path.join(dir, "css", "shadcn.css"), vendoredCss(installedShadcn(dir)));
      expect(vendoredCssProblems(dir)).toEqual([]);
    });

    it("reports an edited, missing or outdated copy", () => {
      const edited = fixture({ pinned: "1.0.0", installed: "1.0.0", vendored: "/* edited */" });
      expect(vendoredCssProblems(edited)).toEqual([
        expect.stringMatching(/css\/shadcn\.css does not match shadcn@1\.0\.0/),
      ]);
      rmSync(edited, { recursive: true, force: true });

      const missing = fixture({ pinned: "1.0.0", installed: "1.0.0" });
      expect(vendoredCssProblems(missing)).toHaveLength(1);
      rmSync(missing, { recursive: true, force: true });

      const bumped = fixture({ pinned: "1.0.0", installed: "1.0.0", vendored: "" });
      writeFileSync(path.join(bumped, "css", "shadcn.css"), vendoredCss(installedShadcn(bumped)));
      writeFileSync(
        path.join(bumped, "node_modules", "shadcn", "dist", "tailwind.css"),
        "@utility a { color: blue; }\n",
      );
      expect(vendoredCssProblems(bumped)).toHaveLength(1);
    });

    it("reports a pinned version that is not the installed one", () => {
      const dir = fixture({ pinned: "^1.0.0", installed: "1.2.0", vendored: "" });
      writeFileSync(path.join(dir, "css", "shadcn.css"), vendoredCss(installedShadcn(dir)));
      expect(vendoredCssProblems(dir)).toEqual([
        expect.stringMatching(/pins shadcn \^1\.0\.0, but 1\.2\.0 is installed/),
      ]);
    });
  });
});
