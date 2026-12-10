#!/usr/bin/env node
// Checks that the playground's built CSS contains utility classes that only appear inside the
// package's built components. If Tailwind did not scan @konvotech/sutlac's dist, they are missing.
//
//   npm run build && npm run build -w playground && node scripts/check-playground-css.mjs

import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const assets = fileURLToPath(new URL("../apps/playground/dist/assets/", import.meta.url));
const cssFile = readdirSync(assets).find((name) => name.endsWith(".css"));
if (!cssFile) throw new Error(`No CSS in ${assets}; build the playground first.`);
const css = readFileSync(new URL(cssFile, `file://${assets}`), "utf8");

// Escaped selectors as Tailwind emits them. Each class is used only in the named component, never
// in the playground's own source.
const expected = {
  "button.tsx (cva)": ".active\\:not-aria-\\[haspopup\\]\\:translate-y-px",
  "button.tsx (cva size)": ".has-data-\\[icon\\=inline-end\\]\\:pr-2",
  "attachment.tsx": ".group-data-\\[state\\=processing\\]\\/attachment\\:shimmer",
  "message-scroller.tsx": ".data-\\[active\\=false\\]\\:duration-400",
  "switch.tsx": ".data-checked\\:bg-primary",
  "calendar.tsx": ".data-\\[selected-single\\=true\\]\\:bg-primary",
  "code-block.tsx": ".group-data-\\[size\\=sm\\]\\/code-block\\:px-3",
  "shadcn.css (custom variant)": "[data-checked]:not([data-checked=false])",
  "shadcn.css (utility)": ".no-scrollbar{",
};

const missing = Object.entries(expected).filter(([, selector]) => !css.includes(selector));
for (const [source, selector] of Object.entries(expected)) {
  console.log(
    `${missing.some(([s]) => s === source) ? "MISSING" : "ok     "} ${selector}  (${source})`,
  );
}
if (missing.length > 0) {
  console.error("Tailwind did not generate classes from the package's components.");
  process.exit(1);
}
