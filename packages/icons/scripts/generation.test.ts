import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { assignCanonicalNames, normalizeSvg, toKebabCase, toPascalCase } from "./generation.mjs";
import {
  batches,
  discoverIcons,
  figmaRequest,
  retryAfterMilliseconds,
  runGenerator,
} from "./generate.mjs";

const fixturePage = {
  id: "0:1",
  name: "Files",
  type: "SECTION",
  children: [
    {
      id: "1:2",
      name: "folder-open-01",
      type: "COMPONENT",
      absoluteBoundingBox: { width: 24, height: 24 },
      children: [{ id: "1:3", name: "path", type: "VECTOR" }],
    },
  ],
};

describe("icon generation", () => {
  it("normalizes Figma names deterministically", () => {
    expect(toPascalCase("folder-open-01")).toBe("FolderOpen01");
    expect(toKebabCase("FolderOpen01")).toBe("folder-open01");
  });

  it("deduplicates identical collisions and suffixes distinct collisions", () => {
    const records = assignCanonicalNames([
      { sourceName: "share", hash: "same", nodeId: "1:1" },
      { sourceName: "share", hash: "same", nodeId: "1:2" },
      { sourceName: "share", hash: "different", nodeId: "1:3" },
    ]);

    expect(records.map((record) => record.canonicalName)).toEqual(["Share", "ShareAlt2"]);
  });

  it("preserves the viewBox and converts black strokes to inherited color", () => {
    const result = normalizeSvg(
      '<svg viewBox="0 0 24 24"><path d="M1 1h22" stroke="black" stroke-width="2" stroke-linecap="round"/></svg>',
      "sample",
    );

    expect(result.viewBox).toBe("0 0 24 24");
    expect(result.nodes).toEqual([["path", { d: "M1 1h22", stroke: "currentColor" }]]);
  });

  it("rejects unsupported SVG elements", () => {
    expect(() => normalizeSvg('<svg viewBox="0 0 24 24"><text>bad</text></svg>', "bad")).toThrow(
      /Unsupported SVG element/u,
    );
  });

  it("discovers local icon components and rejects text or raster content", () => {
    const component = fixturePage.children[0];
    expect(discoverIcons(fixturePage)).toEqual([
      expect.objectContaining({
        nodeId: "1:2",
        sourceName: "folder-open-01",
        canonicalName: "FolderOpen01",
        category: "Files",
      }),
    ]);

    expect(() =>
      discoverIcons({
        id: "0:1",
        name: "Bad",
        type: "SECTION",
        children: [
          {
            ...component,
            children: [{ id: "1:4", name: "label", type: "TEXT" }],
          },
        ],
      }),
    ).toThrow(/Unsupported content/u);
  });

  it("caps render batches and parses Retry-After values", () => {
    expect(
      batches(Array.from({ length: 401 }, (_, index) => index)).map((batch) => batch.length),
    ).toEqual([200, 200, 1]);
    expect(() => batches([1], 201)).toThrow(/between 1 and 200/u);
    expect(retryAfterMilliseconds("2", 0)).toBe(2_000);
    expect(retryAfterMilliseconds("Thu, 01 Jan 1970 00:00:03 GMT", 0)).toBe(3_000);
  });

  it("does not send the Figma token to signed SVG asset URLs", async () => {
    let receivedOptions;
    const result = await figmaRequest("https://assets.test/icon.svg", {
      token: "secret-token",
      authenticated: false,
      responseType: "text",
      fetchImpl: async (_url, options) => {
        receivedOptions = options;
        return {
          ok: true,
          status: 200,
          statusText: "OK",
          text: async () => "<svg />",
        };
      },
    });

    expect(result).toBe("<svg />");
    expect(receivedOptions).toEqual({ headers: undefined });
  });

  it("resumes from cached SVG downloads without another render request", async () => {
    const cacheRoot = await mkdtemp(path.join(os.tmpdir(), "imece-icons-test-"));
    const urls = [];
    const request = async (url) => {
      urls.push(url);
      if (url.includes("/nodes?")) {
        return { version: "fixture-v1", nodes: { "0:1": { document: fixturePage } } };
      }
      if (url.includes("/images/")) return { images: { "1:2": "https://assets.test/icon.svg" } };
      return '<svg viewBox="0 0 24 24"><path d="M1 1h22" stroke="black"/></svg>';
    };
    const writePackage = async (records) => records;

    try {
      const first = await runGenerator({
        token: "fixture",
        cacheRoot,
        request,
        minimumInventory: 1,
        priorInventoryCount: 1,
        writePackage,
      });
      expect(first).toHaveLength(1);
      expect(urls).toHaveLength(3);

      urls.length = 0;
      await runGenerator({
        token: "fixture",
        cacheRoot,
        request,
        minimumInventory: 1,
        priorInventoryCount: 1,
        writePackage,
      });
      expect(urls).toHaveLength(1);
    } finally {
      await rm(cacheRoot, { recursive: true, force: true });
    }
  });

  it("rejects failed Figma exports", async () => {
    const cacheRoot = await mkdtemp(path.join(os.tmpdir(), "imece-icons-test-"));
    const request = async (url) =>
      url.includes("/nodes?")
        ? { version: "fixture-v2", nodes: { "0:1": { document: fixturePage } } }
        : { images: {} };

    try {
      await expect(
        runGenerator({
          token: "fixture",
          cacheRoot,
          request,
          minimumInventory: 1,
          priorInventoryCount: 1,
          writePackage: async () => [],
        }),
      ).rejects.toThrow(/failed to render/u);
    } finally {
      await rm(cacheRoot, { recursive: true, force: true });
    }
  });
});
