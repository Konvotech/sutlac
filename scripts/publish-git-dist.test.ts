import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Runs scripts/publish-git-dist.mjs in a throwaway copy of the repository layout with two tiny
// prebuilt packages, against a local bare repository standing in for origin.

const script = fileURLToPath(new URL("./publish-git-dist.mjs", import.meta.url));
const identity = {
  GIT_AUTHOR_NAME: "Test",
  GIT_AUTHOR_EMAIL: "test@example.com",
  GIT_COMMITTER_NAME: "Test",
  GIT_COMMITTER_EMAIL: "test@example.com",
};

let work: string;
let repo: string;
let bare: string;

function writePackage(dir: string, manifest: Record<string, unknown>) {
  mkdirSync(path.join(repo, dir, "dist"), { recursive: true });
  writeFileSync(path.join(repo, dir, "dist", "index.js"), "export {};\n");
  writeFileSync(
    path.join(repo, dir, "package.json"),
    JSON.stringify({ version: "9.9.9", files: ["dist"], ...manifest }, null, 2),
  );
}

function publish(...args: string[]) {
  const result = spawnSync(
    process.execPath,
    [path.join(repo, "scripts", "publish-git-dist.mjs"), "--skip-build", ...args],
    { cwd: repo, encoding: "utf8", env: { ...process.env, ...identity } },
  );
  return { status: result.status, output: `${result.stdout}\n${result.stderr}` };
}

const remoteTags = () =>
  execFileSync("git", ["ls-remote", "--tags", bare], { encoding: "utf8" })
    .split("\n")
    .filter(Boolean)
    .map((line) => line.split("\t")[1]);

describe("publish-git-dist.mjs", () => {
  beforeAll(() => {
    work = mkdtempSync(path.join(tmpdir(), "sutlac-publish-test-"));
    repo = path.join(work, "repo");
    bare = path.join(work, "origin.git");
    mkdirSync(path.join(repo, "scripts"), { recursive: true });
    copyFileSync(script, path.join(repo, "scripts", "publish-git-dist.mjs"));
    writePackage("packages/icons", { name: "@konvotech/sutlac-icons" });
    writePackage("packages/ui", {
      name: "@konvotech/sutlac",
      dependencies: { "@konvotech/sutlac-icons": "9.9.9" },
    });
    const git = (...args: string[]) =>
      execFileSync("git", args, { cwd: repo, env: { ...process.env, ...identity } });
    git("init", "--quiet", "--initial-branch=main");
    git("add", "--all");
    git("commit", "--quiet", "-m", "Fixture");
  });

  afterAll(() => rmSync(work, { recursive: true, force: true }));

  it("pushes both dist tags to a new remote", () => {
    const { status, output } = publish("--local", bare);
    expect(status, output).toBe(0);
    expect(remoteTags()).toEqual(
      expect.arrayContaining(["refs/tags/icons-v9.9.9", "refs/tags/ui-v9.9.9"]),
    );
  });

  it("only warns about existing tags in a dry run", () => {
    const { status, output } = publish("--remote", pathToFileURL(bare).href, "--dry-run");
    expect(status, output).toBe(0);
    expect(output).toMatch(
      /warning: these tags already exist on .*continuing because of --dry-run/,
    );
    expect(output).toContain("Dry run; would run: git push --atomic");
  });

  it("refuses to overwrite existing tags when publishing", () => {
    for (const args of [
      ["--remote", pathToFileURL(bare).href],
      ["--local", bare],
    ]) {
      const { status, output } = publish(...args);
      expect(status, output).toBe(1);
      expect(output).toContain("these tags already exist on");
      expect(output).not.toContain("Pushed ");
    }
  });
});
