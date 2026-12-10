#!/usr/bin/env node
// Copies `shadcn/tailwind.css` (the custom variants, utilities and keyframes the shadcn components
// use) from the `shadcn` devDependency into css/shadcn.css, so apps don't have to install the
// shadcn CLI and its dependencies just for one CSS file. Run it after changing the `shadcn`
// version in packages/ui/package.json:
//
//   npm run shadcn:vendor-css -w @konvotech/sutlac
//
// With `--check` it only reports whether css/shadcn.css still matches the installed shadcn
// version (`npm test` runs the same check).

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
export const vendoredPath = path.join(packageRoot, "css", "shadcn.css");

/** The installed `shadcn` package: its version and the path and text of its tailwind.css. */
export function installedShadcn(root = packageRoot) {
  const require = createRequire(path.join(root, "package.json"));
  const cssPath = require.resolve("shadcn/tailwind.css");
  let dir = path.dirname(cssPath);
  while (!existsSync(path.join(dir, "package.json"))) {
    const parent = path.dirname(dir);
    if (parent === dir) throw new Error(`No package.json above ${cssPath}`);
    dir = parent;
  }
  const manifest = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
  if (manifest.name !== "shadcn") throw new Error(`${cssPath} is not inside the shadcn package`);
  return {
    version: manifest.version,
    file: path.relative(dir, cssPath).split(path.sep).join("/"),
    css: readFileSync(cssPath, "utf8"),
  };
}

/** The `shadcn` version pinned in packages/ui/package.json's devDependencies. */
export function pinnedShadcnVersion(root = packageRoot) {
  const manifest = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
  return manifest.devDependencies?.shadcn;
}

/** The full contents of css/shadcn.css for the given shadcn release. */
export function vendoredCss({ version, file, css }) {
  return (
    [
      "/*",
      ` * Vendored from shadcn@${version} (${file}, imported upstream as "shadcn/tailwind.css").`,
      " * MIT License, Copyright (c) 2023 shadcn; see THIRD_PARTY_NOTICES.md.",
      " *",
      " * Do not edit: everything below this comment is the upstream file, byte for byte. To refresh",
      " * it, change the `shadcn` devDependency in packages/ui/package.json, run `npm install`, then",
      " * `npm run shadcn:vendor-css -w @konvotech/sutlac`. `npm test` fails while this copy differs",
      " * from the installed shadcn version.",
      " */",
      "",
    ].join("\n") + css
  );
}

/** Problems that make css/shadcn.css stale, as messages; empty when it is up to date. */
export function vendoredCssProblems(root = packageRoot) {
  const installed = installedShadcn(root);
  const pinned = pinnedShadcnVersion(root);
  const problems = [];
  if (pinned !== installed.version) {
    problems.push(
      `packages/ui/package.json pins shadcn ${pinned}, but ${installed.version} is installed; ` +
        "pin an exact version and run `npm install`.",
    );
  }
  const target = path.join(root, "css", "shadcn.css");
  const current = existsSync(target) ? readFileSync(target, "utf8") : undefined;
  if (current !== vendoredCss(installed)) {
    problems.push(
      `css/shadcn.css does not match shadcn@${installed.version}/${installed.file}; ` +
        "run `npm run shadcn:vendor-css -w @konvotech/sutlac`.",
    );
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--check")) {
    const problems = vendoredCssProblems();
    for (const problem of problems) console.error(problem);
    process.exit(problems.length > 0 ? 1 : 0);
  }
  const installed = installedShadcn();
  writeFileSync(vendoredPath, vendoredCss(installed));
  console.log(`Wrote css/shadcn.css from shadcn@${installed.version}/${installed.file}.`);
}
