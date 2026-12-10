#!/usr/bin/env node
// Installs the packed packages into a throwaway Vite + Tailwind CSS v4 app outside the workspace
// and builds it, the way a product repository consumes them from the registry. It then checks that
// the built CSS contains classes from components the app does NOT import, which only works when
// `@source` in @konvotech/sutlac/styles.css makes Tailwind scan the package inside node_modules.
//
//   npm run build && node scripts/smoke-consumer.mjs [--keep]

import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const work = mkdtempSync(path.join(tmpdir(), "sutlac-consumer-"));
const packs = path.join(work, "packs");
const app = path.join(work, "app");
mkdirSync(packs);
mkdirSync(path.join(app, "src"), { recursive: true });

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const run = (args, cwd) => execFileSync(npm, args, { cwd, stdio: ["ignore", "pipe", "inherit"] });

run(
  ["pack", "-w", "@konvotech/sutlac", "-w", "@konvotech/sutlac-icons", "--pack-destination", packs],
  repo,
);
const tarballs = readdirSync(packs);
const uiTarball = path.join(
  packs,
  tarballs.find((name) => !name.includes("icons")),
);
const iconsTarball = path.join(
  packs,
  tarballs.find((name) => name.includes("icons")),
);

const workspaceVersion = (name) => {
  const lock = JSON.parse(readFileSync(path.join(repo, "package-lock.json"), "utf8"));
  return lock.packages[`node_modules/${name}`].version;
};
const pinned = (names) => Object.fromEntries(names.map((name) => [name, workspaceVersion(name)]));

writeFileSync(
  path.join(app, "package.json"),
  JSON.stringify(
    {
      name: "sutlac-consumer-smoke",
      private: true,
      type: "module",
      dependencies: {
        "@konvotech/sutlac": `file:${uiTarball}`,
        "@konvotech/sutlac-icons": `file:${iconsTarball}`,
        ...pinned([
          "@base-ui/react",
          "react",
          "react-dom",
          "shadcn",
          "sonner",
          "tailwindcss",
          "tw-animate-css",
        ]),
      },
      devDependencies: pinned(["@tailwindcss/vite", "@vitejs/plugin-react", "vite"]),
    },
    null,
    2,
  ),
);
// A git repository whose .gitignore excludes node_modules, like a real product repository.
writeFileSync(path.join(app, ".gitignore"), "node_modules/\ndist/\n");
execFileSync("git", ["init", "-q"], { cwd: app });
writeFileSync(
  path.join(app, "vite.config.js"),
  `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig({ plugins: [react(), tailwindcss()] });
`,
);
writeFileSync(
  path.join(app, "index.html"),
  `<!doctype html><html><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>\n`,
);
writeFileSync(
  path.join(app, "src", "index.css"),
  `@import "@konvotech/sutlac/styles.css";\n:root { --primary: oklch(0.55 0.2 260); }\n`,
);
writeFileSync(
  path.join(app, "src", "main.jsx"),
  `import { createRoot } from "react-dom/client";
import { Button } from "@konvotech/sutlac/components/button";
import { Toaster } from "@konvotech/sutlac/components/sonner";
import { cn } from "@konvotech/sutlac/utils";
import "./index.css";
createRoot(document.getElementById("root")).render(<><Button className={cn("m-2")}>Hi</Button><Toaster /></>);
`,
);

run(["install", "--no-audit", "--no-fund", "--prefer-offline"], app);
run(["exec", "--", "vite", "build"], app);

const assets = path.join(app, "dist", "assets");
const css = readFileSync(
  path.join(
    assets,
    readdirSync(assets).find((n) => n.endsWith(".css")),
  ),
  "utf8",
);
const expected = {
  "button.tsx (imported)": ".active\\:not-aria-\\[haspopup\\]\\:translate-y-px",
  "attachment.tsx (not imported)": ".group-data-\\[state\\=processing\\]\\/attachment\\:shimmer",
  "switch.tsx (not imported)": ".data-checked\\:bg-primary",
  "sidebar.tsx (styles.css rule)": ".t-icon-swap",
};
let failed = false;
for (const [source, selector] of Object.entries(expected)) {
  const ok = css.includes(selector);
  failed ||= !ok;
  console.log(`${ok ? "ok     " : "MISSING"} ${selector}  (${source})`);
}
const overrideAfterTheme =
  css.lastIndexOf("--primary:oklch(55% .2 260)") > css.indexOf("--primary:#1c1b19");
console.log(
  `${overrideAfterTheme ? "ok     " : "MISSING"} app token override comes after the theme`,
);
failed ||= !overrideAfterTheme;

if (process.argv.includes("--keep")) console.log(`Kept ${work}`);
else rmSync(work, { recursive: true, force: true });
if (failed) process.exit(1);
