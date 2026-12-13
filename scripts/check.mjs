#!/usr/bin/env node
// Runs every check a change has to pass before it is merged. There is no CI for pull requests:
// run this locally (after `npm ci`) and only merge when it passes.
//
//   npm run check
//
// The steps, in order (it stops at the first failure):
//   1. formatting (oxfmt --check)
//   2. the package and playground versions agree (scripts/set-version.mjs --check)
//   3. typecheck (packages, tests and the playground)
//   4. tests (Vitest)
//   5. build the packages
//   6. build the playground and check that the package's classes are in its CSS
//   7. the published files: `npm pack --dry-run`, no aliased shadcn imports left, and no
//      app-specific imports (`@arf/…`, `next-themes`) in the packages' sources, dist or CSS
//   8. install the packed packages in a fresh app and build it (scripts/smoke-consumer.mjs)
//   9. build the dist tags without pushing them (scripts/publish-git-dist.mjs --dry-run), then
//      install them from a local bare repository with npm and with pnpm 9 and build the app
//
// The smoke tests install from the npm registry, so they need network access.

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const node = process.execPath;
const uiVersion = JSON.parse(
  readFileSync(path.join(repo, "packages/ui/package.json"), "utf8"),
).version;

// Imports of the app the components came from, which must not end up in the packages.
function checkNoAppImports() {
  const roots = ["icons/src", "icons/dist", "ui/src", "ui/dist", "ui/css"].map((dir) =>
    path.join(repo, "packages", dir),
  );
  const extensions = new Set([".ts", ".tsx", ".js", ".css"]);
  const pattern = /@arf\/|from ['"]next-themes['"]/;
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (extensions.has(path.extname(entry.name))) {
        readFileSync(file, "utf8")
          .split("\n")
          .forEach((line, index) => {
            if (pattern.test(line))
              found.push(`${path.relative(repo, file)}:${index + 1}: ${line}`);
          });
      }
    }
  };
  for (const dir of roots) if (existsSync(dir)) walk(dir);
  if (found.length > 0) {
    console.error(found.join("\n"));
    throw new Error("App-specific imports remain in the packages.");
  }
}

const steps = [
  ["Format", [npm, "run", "fmt:check"]],
  ["Package versions", [node, "scripts/set-version.mjs", "--check", uiVersion]],
  ["Typecheck", [npm, "run", "typecheck"]],
  ["Test", [npm, "test"]],
  ["Build", [npm, "run", "build"]],
  ["Build the playground", [npm, "run", "build", "-w", "playground"]],
  [
    "Check the package classes are in the playground CSS",
    [node, "scripts/check-playground-css.mjs"],
  ],
  [
    "Pack the published files (dry run)",
    [npm, "pack", "--dry-run", "-w", "@konvotech/sutlac", "-w", "@konvotech/sutlac-icons"],
  ],
  [
    "No aliased shadcn imports",
    [npm, "run", "shadcn:fix-imports", "-w", "@konvotech/sutlac", "--", "--check"],
  ],
  ["No app-specific imports in the packages", checkNoAppImports],
  ["Install the packed packages in a fresh app and build it", [npm, "run", "smoke:consumer"]],
  [
    "Build the dist tags (dry run)",
    [node, "scripts/publish-git-dist.mjs", "--dry-run", "--skip-build"],
  ],
  [
    "Install the dist tags from a local bare repository with npm",
    [node, "scripts/smoke-consumer.mjs", "--git"],
  ],
  [
    "Install the dist tags from a local bare repository with pnpm 9",
    [node, "scripts/smoke-consumer.mjs", "--git", "--pm", "pnpm"],
  ],
];

const started = Date.now();
for (const [index, [label, run]] of steps.entries()) {
  console.log(`\n=== [${index + 1}/${steps.length}] ${label}`);
  let ok = true;
  if (typeof run === "function") {
    try {
      run();
    } catch (error) {
      console.error(error.message);
      ok = false;
    }
  } else {
    const [command, ...args] = run;
    const result = spawnSync(command, args, { cwd: repo, stdio: "inherit" });
    if (result.error) console.error(result.error.message);
    ok = result.status === 0;
  }
  if (!ok) {
    console.error(`\ncheck: failed at step ${index + 1}/${steps.length}: ${label}`);
    process.exit(1);
  }
}
const seconds = Math.round((Date.now() - started) / 1000);
console.log(`\ncheck: all ${steps.length} steps passed in ${seconds}s.`);
