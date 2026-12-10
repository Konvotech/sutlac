#!/usr/bin/env node
// Sets the version of both published packages, and the UI package's dependency on the icons, in
// one step. The release workflow publishes them together, as the `icons-v<version>` and
// `ui-v<version>` dist tags, from a `v<version>` tag.
//
//   node scripts/set-version.mjs 0.2.0
//   node scripts/set-version.mjs --check v0.2.0   (CI: the tag must match every package)

import { readFileSync, writeFileSync } from "node:fs";

const files = {
  icons: new URL("../packages/icons/package.json", import.meta.url),
  ui: new URL("../packages/ui/package.json", import.meta.url),
};
const read = (url) => JSON.parse(readFileSync(url, "utf8"));
const write = (url, value) => writeFileSync(url, `${JSON.stringify(value, null, 2)}\n`);

const args = process.argv.slice(2);
const check = args.includes("--check");
const version = args.find((arg) => !arg.startsWith("--"))?.replace(/^v/, "");
if (!version || !/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version)) {
  console.error("Usage: node scripts/set-version.mjs [--check] <version>");
  process.exit(2);
}

const icons = read(files.icons);
const ui = read(files.ui);

if (check) {
  const found = {
    [icons.name]: icons.version,
    [ui.name]: ui.version,
    [`${ui.name} -> ${icons.name}`]: ui.dependencies[icons.name],
  };
  const wrong = Object.entries(found).filter(([, value]) => value !== version);
  for (const [name, value] of wrong) console.error(`${name} is ${value}, expected ${version}`);
  if (wrong.length > 0) process.exit(1);
  console.log(`All packages are at ${version}.`);
} else {
  icons.version = version;
  ui.version = version;
  ui.dependencies[icons.name] = version;
  write(files.icons, icons);
  write(files.ui, ui);
  console.log(
    `Set ${icons.name} and ${ui.name} to ${version}. Run \`npm install\` to update the lockfile.`,
  );
}
