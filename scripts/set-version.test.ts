import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

// Runs scripts/set-version.mjs in a throwaway copy of the repository layout: the two published
// packages and two workspace apps, one of which pins both packages.

const script = fileURLToPath(new URL("./set-version.mjs", import.meta.url));

let repo: string;

const manifestPath = (dir: string) => path.join(repo, dir, "package.json");
const writeManifest = (dir: string, manifest: Record<string, unknown>) => {
  mkdirSync(path.join(repo, dir), { recursive: true });
  writeFileSync(manifestPath(dir), `${JSON.stringify(manifest, null, 2)}\n`);
};
const readManifest = (dir: string) => JSON.parse(readFileSync(manifestPath(dir), "utf8"));

function setVersion(...args: string[]) {
  const result = spawnSync(
    process.execPath,
    [path.join(repo, "scripts", "set-version.mjs"), ...args],
    {
      cwd: repo,
      encoding: "utf8",
    },
  );
  return { status: result.status, output: `${result.stdout}\n${result.stderr}` };
}

describe("set-version.mjs", () => {
  beforeEach(() => {
    repo = mkdtempSync(path.join(tmpdir(), "sutlac-set-version-test-"));
    mkdirSync(path.join(repo, "scripts"));
    copyFileSync(script, path.join(repo, "scripts", "set-version.mjs"));
    writeManifest("packages/icons", { name: "@konvotech/sutlac-icons", version: "0.2.0" });
    writeManifest("packages/ui", {
      name: "@konvotech/sutlac",
      version: "0.2.0",
      dependencies: { "@konvotech/sutlac-icons": "0.2.0", clsx: "2.1.1" },
    });
    writeManifest("apps/playground", {
      name: "playground",
      version: "0.1.0",
      private: true,
      dependencies: {
        "@konvotech/sutlac": "0.2.0",
        "@konvotech/sutlac-icons": "0.2.0",
        react: "19.2.7",
      },
    });
    writeManifest("apps/docs", {
      name: "docs",
      version: "1.0.0",
      devDependencies: { "@konvotech/sutlac": "0.2.0", vite: "8.1.4" },
    });
    // An app that doesn't use the packages is left alone, byte for byte.
    mkdirSync(path.join(repo, "apps", "other"));
    writeFileSync(manifestPath("apps/other"), '{ "name": "other", "version": "3.0.0" }');
  });

  afterEach(() => {
    rmSync(repo, { recursive: true, force: true });
  });

  it("sets both packages, ui's icons dependency and the apps' pins", () => {
    const result = setVersion("0.3.0");
    expect(result.status, result.output).toBe(0);
    expect(result.output).toContain("and their pins in docs, playground");

    expect(readManifest("packages/icons").version).toBe("0.3.0");
    const ui = readManifest("packages/ui");
    expect(ui.version).toBe("0.3.0");
    expect(ui.dependencies).toEqual({ "@konvotech/sutlac-icons": "0.3.0", clsx: "2.1.1" });

    const playground = readManifest("apps/playground");
    expect(playground.version).toBe("0.1.0");
    expect(playground.dependencies).toEqual({
      "@konvotech/sutlac": "0.3.0",
      "@konvotech/sutlac-icons": "0.3.0",
      react: "19.2.7",
    });
    const docs = readManifest("apps/docs");
    expect(docs.version).toBe("1.0.0");
    expect(docs.devDependencies).toEqual({ "@konvotech/sutlac": "0.3.0", vite: "8.1.4" });
    expect(readFileSync(manifestPath("apps/other"), "utf8")).toBe(
      '{ "name": "other", "version": "3.0.0" }',
    );

    expect(setVersion("--check", "v0.3.0").status).toBe(0);
  });

  it("fails the check when an app pins another version", () => {
    expect(setVersion("0.3.0").status).toBe(0);
    const playground = readManifest("apps/playground");
    playground.dependencies["@konvotech/sutlac-icons"] = "0.2.0";
    writeManifest("apps/playground", playground);

    const result = setVersion("--check", "v0.3.0");
    expect(result.status).toBe(1);
    expect(result.output).toContain(
      "playground -> @konvotech/sutlac-icons is 0.2.0, expected 0.3.0",
    );
  });

  it("fails the check when the packages are at another version", () => {
    const result = setVersion("--check", "v0.3.0");
    expect(result.status).toBe(1);
    expect(result.output).toContain("@konvotech/sutlac is 0.2.0, expected 0.3.0");
    expect(result.output).toContain("playground -> @konvotech/sutlac is 0.2.0, expected 0.3.0");
    expect(result.output).toContain("docs -> @konvotech/sutlac is 0.2.0, expected 0.3.0");
  });

  it("rejects a missing or malformed version", () => {
    expect(setVersion().status).toBe(2);
    expect(setVersion("three").status).toBe(2);
  });
});
