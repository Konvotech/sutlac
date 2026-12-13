#!/usr/bin/env node
// Sets the version of both published packages, the UI package's dependency on the icons, and the
// exact pins on both in the workspace apps (apps/*/package.json, such as the playground), in one
// step: an app pinning an older version would make `npm install` fetch it from the registry
// instead of linking the workspace. The release workflow publishes the packages together, as the
// `icons-v<version>` and `ui-v<version>` dist tags, from a `v<version>` tag.
//
//   node scripts/set-version.mjs 0.2.0
//   node scripts/set-version.mjs --check v0.2.0   (the release workflow: the tag must match every package)

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const files = {
  icons: new URL("../packages/icons/package.json", import.meta.url),
  ui: new URL("../packages/ui/package.json", import.meta.url),
};
const appsDir = new URL("../apps/", import.meta.url);
const appFiles = existsSync(appsDir)
  ? readdirSync(appsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort()
      .map((name) => new URL(`${name}/package.json`, appsDir))
      .filter((url) => existsSync(url))
  : [];
const dependencyFields = ["dependencies", "devDependencies", "peerDependencies"];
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
const published = [icons.name, ui.name];
const apps = appFiles.map((url) => ({ url, manifest: read(url) }));
// Every pin of a published package in an app, in any dependency field.
const appPins = apps.flatMap((app) =>
  dependencyFields.flatMap((field) =>
    published
      .filter((name) => app.manifest[field]?.[name] !== undefined)
      .map((name) => ({ app, deps: app.manifest[field], name })),
  ),
);
const pinLabel = ({ app, name }) => `${app.manifest.name} -> ${name}`;

if (check) {
  const found = {
    [icons.name]: icons.version,
    [ui.name]: ui.version,
    [`${ui.name} -> ${icons.name}`]: ui.dependencies[icons.name],
    ...Object.fromEntries(appPins.map((pin) => [pinLabel(pin), pin.deps[pin.name]])),
  };
  const wrong = Object.entries(found).filter(([, value]) => value !== version);
  for (const [name, value] of wrong) console.error(`${name} is ${value}, expected ${version}`);
  if (wrong.length > 0) process.exit(1);
  console.log(`All packages are at ${version}.`);
} else {
  icons.version = version;
  ui.version = version;
  ui.dependencies[icons.name] = version;
  for (const { deps, name } of appPins) deps[name] = version;
  const pinnedApps = [...new Set(appPins.map(({ app }) => app))];
  write(files.icons, icons);
  write(files.ui, ui);
  for (const { url, manifest } of pinnedApps) write(url, manifest);
  const pinned = pinnedApps.map(({ manifest }) => manifest.name);
  console.log(
    `Set ${icons.name} and ${ui.name} to ${version}` +
      (pinned.length > 0 ? `, and their pins in ${pinned.join(", ")}` : "") +
      ". Run `npm install` to update the lockfile.",
  );
}
