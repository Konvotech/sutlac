#!/usr/bin/env node
// Publishes the built packages as "dist tags" in this git repository, so product repositories can
// install them as git dependencies (`git+https://github.com/Konvotech/sutlac.git#ui-v0.2.0`)
// instead of from a package registry.
//
// For each package (icons first, then ui) at version X it runs `npm pack`, makes an orphan commit
// whose tree is exactly the packed files at the root, rewrites that package.json for git installs
// (no scripts, devDependencies or publishConfig; ui depends on icons through `#icons-vX`), and
// pushes annotated tags `icons-vX` and `ui-vX` in one atomic push. It never overwrites a tag and
// never creates local refs: the commits and tag objects are only reachable from the pushed tags.
//
//   node scripts/publish-git-dist.mjs [vX.Y.Z] [options]
//
//   --remote <name|url>   where to push the tags (default: origin)
//   --local <path>        push to a local bare repository instead, for tests (created if
//                         missing, with an empty main branch)
//   --dry-run             build the commits and tags and show them, but push nothing (tags that
//                         already exist on the remote are only a warning)
//   --repo-url <url>      git URL of this repository, used for ui's icons dependency
//                         (default: https://github.com/Konvotech/sutlac.git)
//   --skip-build          use the existing dist/ instead of running `npm run build` first
//
// Pushing to a real remote requires a clean working tree, so the tags match the source commit.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const repo = fileURLToPath(new URL("..", import.meta.url));
const DEFAULT_REPO_URL = "https://github.com/Konvotech/sutlac.git";

// Icons first: the ui tag's package.json points at the icons tag.
const packages = [
  { key: "icons", dir: "packages/icons" },
  { key: "ui", dir: "packages/ui" },
];

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    remote: { type: "string", default: "origin" },
    local: { type: "string" },
    "dry-run": { type: "boolean", default: false },
    "repo-url": { type: "string", default: DEFAULT_REPO_URL },
    "skip-build": { type: "boolean", default: false },
    help: { type: "boolean", short: "h", default: false },
  },
});
if (options.help || positionals.length > 1) {
  const usage = readFileSync(fileURLToPath(import.meta.url), "utf8")
    .split("\n")
    .filter((line) => line.startsWith("//"))
    .map((line) => line.replace(/^\/\/ ?/, ""))
    .join("\n");
  console.log(usage);
  process.exit(options.help ? 0 : 2);
}

const fail = (message) => {
  console.error(`publish-git-dist: ${message}`);
  process.exit(1);
};
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const exec = (command, args, { cwd = repo, env, input } = {}) =>
  execFileSync(command, args, {
    cwd,
    env: env ? { ...process.env, ...env } : process.env,
    input,
    encoding: "utf8",
    stdio: [input === undefined ? "ignore" : "pipe", "pipe", "inherit"],
  }).trim();
const git = (args, opts) => exec("git", args, opts);

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const manifests = Object.fromEntries(
  packages.map(({ key, dir }) => [key, readJson(path.join(repo, dir, "package.json"))]),
);
const iconsName = manifests.icons.name;

// One version for everything, matching the release tag when one is given.
const version = manifests.ui.version;
const requested = positionals[0]?.replace(/^v/, "");
const versions = {
  [manifests.icons.name]: manifests.icons.version,
  [manifests.ui.name]: manifests.ui.version,
  [`${manifests.ui.name} -> ${iconsName}`]: manifests.ui.dependencies?.[iconsName],
};
for (const [name, value] of Object.entries(versions)) {
  if (value !== (requested ?? version))
    fail(`${name} is ${value}, expected ${requested ?? version}`);
}
const tagName = (key) => `${key}-v${version}`;

// The release workflow's runner has no git identity; author the commits and tags as the Actions
// bot there.
const hasConfig = (key) => {
  try {
    return git(["config", key]) !== "";
  } catch {
    return false;
  }
};
if (!process.env.GIT_COMMITTER_EMAIL && !hasConfig("user.email")) {
  for (const role of ["AUTHOR", "COMMITTER"]) {
    process.env[`GIT_${role}_NAME`] ??= "github-actions[bot]";
    process.env[`GIT_${role}_EMAIL`] ??= "41898282+github-actions[bot]@users.noreply.github.com";
  }
}

// Where the tags go.
let remote = options.remote;
const local = options.local !== undefined;
if (local) {
  const bare = path.resolve(options.local);
  remote = pathToFileURL(bare).href;
  if (!existsSync(bare)) {
    // Like GitHub, give it a default branch: npm's git clone fails on a remote without a HEAD.
    git(["init", "--quiet", "--bare", "--initial-branch=main", bare]);
    const empty = git(["mktree"], { cwd: bare, input: "" });
    const main = git(["commit-tree", empty, "-m", "Local test repository"], { cwd: bare });
    git(["update-ref", "refs/heads/main", main], { cwd: bare });
  }
}
const pushing = !options["dry-run"];

const source = git(["rev-parse", "HEAD"]);
if (pushing && !local && git(["status", "--porcelain", "--untracked-files=no"]) !== "") {
  fail("the working tree has uncommitted changes; commit them or use --dry-run / --local.");
}

// Refuse to overwrite: stop before building anything if a tag already exists on the remote. A dry
// run (`npm run check` runs one, usually after the version has been released) only warns.
const refs = packages.map(({ key }) => `refs/tags/${tagName(key)}`);
let existing = "";
try {
  existing = git(["ls-remote", "--tags", remote, ...refs]);
} catch (error) {
  if (pushing) throw error;
  console.warn(`Could not list the tags on ${remote}; continuing because of --dry-run.`);
}
if (existing !== "") {
  if (pushing) {
    fail(`these tags already exist on ${remote}; release a new version instead:\n${existing}`);
  }
  console.warn(
    `publish-git-dist: warning: these tags already exist on ${remote}, so publishing ${version} ` +
      `would be refused; continuing because of --dry-run:\n${existing}`,
  );
}

if (!options["skip-build"]) exec(npm, ["run", "build"], { env: { npm_config_loglevel: "warn" } });

const work = mkdtempSync(path.join(tmpdir(), "sutlac-git-dist-"));
const tags = {};
try {
  for (const { key, dir } of packages) {
    const manifest = manifests[key];
    const tag = tagName(key);

    // `npm pack` decides the files, exactly as for a registry publish.
    const packDir = path.join(work, key);
    const unpacked = path.join(packDir, "package");
    mkdirSync(packDir);
    const [packed] = JSON.parse(
      exec(npm, ["pack", "--json", "--pack-destination", packDir], { cwd: path.join(repo, dir) }),
    );
    exec("tar", ["-xzf", path.join(packDir, packed.filename), "-C", packDir]);
    for (const required of ["package.json", "dist"]) {
      if (!existsSync(path.join(unpacked, required))) {
        fail(`${manifest.name}: the packed files have no ${required}; build the packages first.`);
      }
    }

    // A git dependency must install as-is: no lifecycle scripts (npm and pnpm would run `prepare`
    // after cloning), nothing only this repository needs, and the icons from their own dist tag.
    const pkg = readJson(path.join(unpacked, "package.json"));
    delete pkg.scripts;
    delete pkg.devDependencies;
    delete pkg.publishConfig;
    if (pkg.dependencies?.[iconsName]) {
      pkg.dependencies[iconsName] = `git+${options["repo-url"]}#${tagName("icons")}`;
    }
    writeFileSync(path.join(unpacked, "package.json"), `${JSON.stringify(pkg, null, 2)}\n`);

    // Orphan commit of the unpacked files, written with a throwaway index so neither the working
    // tree nor any branch of this repository changes.
    const env = { GIT_INDEX_FILE: path.join(packDir, "index") };
    const opts = { env };
    const inPackage = ["-c", "core.autocrlf=false", `--work-tree=${unpacked}`];
    git([...inPackage, "add", "--all", "--force", "."], opts);
    const tree = git(["write-tree"], opts);
    const commit = git(
      [
        "commit-tree",
        tree,
        "-m",
        `${pkg.name}@${version}`,
        "-m",
        `Prebuilt package for git installs, built from Konvotech/sutlac@${source}.`,
      ],
      opts,
    );
    const tagger = git(["var", "GIT_COMMITTER_IDENT"]);
    const tagObject = git(["mktag"], {
      input: [
        `object ${commit}`,
        "type commit",
        `tag ${tag}`,
        `tagger ${tagger}`,
        "",
        `${pkg.name}@${version}, built from ${source}`,
        "",
      ].join("\n"),
    });
    tags[tag] = tagObject;

    const files = git(["ls-tree", "-r", "--name-only", commit]).split("\n");
    console.log(`\n${tag}: commit ${commit}, ${files.length} files (from ${source})`);
    for (const file of files.filter((f) => !f.startsWith("dist/"))) console.log(`  ${file}`);
    console.log(`  dist/ (${files.filter((f) => f.startsWith("dist/")).length} files)`);
    if (key === "ui" || options["dry-run"]) {
      console.log(`${tag}/package.json:\n${JSON.stringify(pkg, null, 2)}`);
    }
  }

  const refspecs = Object.entries(tags).map(([tag, object]) => `${object}:refs/tags/${tag}`);
  if (pushing) {
    // Atomic: either both tags land or neither does. No --force, so an existing tag is rejected.
    git(["push", "--atomic", remote, ...refspecs]);
    console.log(`\nPushed ${Object.keys(tags).join(" and ")} to ${remote}.`);
  } else {
    console.log(`\nDry run; would run: git push --atomic ${remote} ${refspecs.join(" ")}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
