#!/usr/bin/env node
// Rewrites the aliased imports that `npx shadcn add` writes (`@/components/button`,
// `@/lib/utils`, ...) and any `@konvotech/sutlac/...` self-imports into relative `.js` imports, so the emitted JavaScript
// resolves inside node_modules without path aliases. Run it after adding a component:
//
//   npm run shadcn:fix-imports -w @konvotech/sutlac
//
// With `--check` it only reports files that still contain aliased self-imports.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const srcRoot = fileURLToPath(new URL("../src", import.meta.url));

/** Maps an aliased specifier to the source-relative path it points at, without extension. */
function aliasTarget(specifier) {
  if (specifier === "@konvotech/sutlac/utils" || specifier === "@/utils") return "lib/utils";
  const match = /^(?:@|@konvotech\/sutlac)\/(components|hooks|lib)\/(.+)$/.exec(specifier);
  if (!match) return undefined;
  // shadcn may still emit the upstream `components/ui/*` layout; it is flat here.
  return `${match[1]}/${match[2].replace(/^ui\//, "")}`;
}

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

/** Rewrites aliased self-imports in `text`, the contents of `file`, into relative imports. */
export function rewriteImports(file, text, root = srcRoot) {
  return text.replace(
    /(["'])((?:@|@konvotech\/sutlac)\/[^"']+|cn)\1/g,
    (whole, quote, specifier) => {
      // The shadcn registry may import `cn` from the `cn` npm package; use the local helper.
      const target = specifier === "cn" ? "lib/utils" : aliasTarget(specifier);
      if (!target) return whole;
      let relative = path
        .relative(path.dirname(file), path.join(root, target))
        .split(path.sep)
        .join("/");
      if (!relative.startsWith(".")) relative = `./${relative}`;
      return `${quote}${relative.replace(/\.(tsx?|js)$/, "")}.js${quote}`;
    },
  );
}

const iconLibraries =
  /from\s+["'](lucide-react|@hugeicons\/[^"']+|@tabler\/icons-react|@phosphor-icons\/react|@remixicon\/react)["']/g;

export function run({ check = false } = {}) {
  const changed = [];
  const iconImports = [];
  for (const file of sourceFiles(srcRoot)) {
    const text = readFileSync(file, "utf8");
    for (const match of text.matchAll(iconLibraries))
      iconImports.push(`${path.relative(process.cwd(), file)}: ${match[1]}`);
    const next = rewriteImports(file, text);
    if (next === text) continue;
    changed.push(path.relative(process.cwd(), file));
    if (!check) writeFileSync(file, next);
  }

  // `npx shadcn add` may add the `cn` package as a dependency; the local helper replaces it.
  const packageJsonPath = fileURLToPath(new URL("../package.json", import.meta.url));
  const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));
  if (packageJson.dependencies?.cn) {
    changed.push("package.json (dependency on cn)");
    if (!check) {
      delete packageJson.dependencies.cn;
      writeFileSync(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`);
    }
  }

  if (iconImports.length > 0) {
    console.warn(
      `Replace these icon imports with @konvotech/sutlac-icons:\n  ${iconImports.join("\n  ")}`,
    );
  }
  if (check && changed.length > 0) {
    console.error(`Aliased self-imports found in:\n  ${changed.join("\n  ")}`);
    console.error("Run `npm run shadcn:fix-imports -w @konvotech/sutlac`.");
    process.exit(1);
  }
  console.log(
    changed.length
      ? `${check ? "Would rewrite" : "Rewrote"} ${changed.length} file(s).`
      : "No aliased self-imports.",
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  run({ check: process.argv.includes("--check") });
}
