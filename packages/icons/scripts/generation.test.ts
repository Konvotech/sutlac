import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import {
  assignCanonicalNames,
  mergeExtras,
  normalizeSvg,
  readExtras,
  toKebabCase,
  toPascalCase,
} from "./generation.mjs";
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
    const cacheRoot = await mkdtemp(path.join(os.tmpdir(), "sutlac-icons-test-"));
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
        fileKey: "fixture-file",
        cacheRoot,
        request,
        minimumInventory: 1,
        priorInventoryCount: 1,
        writePackage,
      });
      expect(first).toHaveLength(1);
      expect(urls).toHaveLength(3);
      expect(urls[0]).toMatch(/^https:\/\/api\.figma\.com\/v1\/files\/fixture-file\/nodes\?/u);

      urls.length = 0;
      await runGenerator({
        token: "fixture",
        fileKey: "fixture-file",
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

  it("requires FIGMA_FILE_KEY instead of a built-in file key", async () => {
    vi.stubEnv("FIGMA_FILE_KEY", undefined);
    try {
      const request = vi.fn();
      await expect(runGenerator({ token: "fixture", request })).rejects.toThrow(
        /FIGMA_FILE_KEY is required/u,
      );
      expect(request).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("rejects failed Figma exports", async () => {
    const cacheRoot = await mkdtemp(path.join(os.tmpdir(), "sutlac-icons-test-"));
    const request = async (url) =>
      url.includes("/nodes?")
        ? { version: "fixture-v2", nodes: { "0:1": { document: fixturePage } } }
        : { images: {} };

    try {
      await expect(
        runGenerator({
          token: "fixture",
          fileKey: "fixture-file",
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

  describe("extra icons", () => {
    const stratis = [
      {
        canonicalName: "DotHorizontal",
        sourceName: "dot-horizontal",
        nodes: [["path", { d: "M1 1h1" }]],
        viewBox: "0 0 24 24",
        hash: "a",
      },
    ];
    const arrow = {
      canonicalName: "ArrowDown",
      sourceName: "arrow-down",
      svg: '<svg viewBox="0 0 24 24"><path d="M12 5v14" stroke="black" stroke-width="2"/></svg>',
    };

    it("reads SVGs and aliases from the extras directory", async () => {
      const directory = await mkdtemp(path.join(os.tmpdir(), "sutlac-icons-extras-"));
      try {
        await writeFile(path.join(directory, "arrow-down.svg"), arrow.svg);
        await writeFile(
          path.join(directory, "aliases.json"),
          JSON.stringify({ DotsHorizontal: "DotHorizontal" }),
        );
        const extras = await readExtras(directory);
        expect(extras).toEqual({
          icons: [
            expect.objectContaining({ canonicalName: "ArrowDown", sourceName: "arrow-down" }),
          ],
          aliases: { DotsHorizontal: "DotHorizontal" },
        });
        expect(await readExtras(path.join(directory, "missing"))).toEqual({
          icons: [],
          aliases: {},
        });
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    });

    it("adds the extra icons and aliases to the Stratis icons", () => {
      const { icons, aliases } = mergeExtras(stratis, {
        icons: [arrow],
        aliases: { DotsHorizontal: "DotHorizontal" },
      });
      expect(icons.map((icon) => [icon.canonicalName, icon.origin, icon.slug])).toEqual([
        ["ArrowDown", "extra", "arrow-down"],
        ["DotHorizontal", "stratis", "dot-horizontal"],
      ]);
      expect(icons[0]).toMatchObject({
        nodeId: null,
        category: "navigation",
        nodes: [["path", { d: "M12 5v14", stroke: "currentColor" }]],
        hash: expect.stringMatching(/^[0-9a-f]{64}$/u),
      });
      expect(aliases).toEqual([
        {
          name: "DotsHorizontal",
          target: "DotHorizontal",
          slug: "dots-horizontal",
          targetSlug: "dot-horizontal",
        },
      ]);
    });

    it("refuses extra icons and aliases that shadow an icon or point nowhere", () => {
      const shadowing = { ...arrow, canonicalName: "DotHorizontal", sourceName: "dot-horizontal" };
      expect(() => mergeExtras(stratis, { icons: [shadowing], aliases: {} })).toThrow(
        /same name as a Stratis icon/u,
      );
      expect(() =>
        mergeExtras(stratis, { icons: [arrow], aliases: { ArrowDown: "DotHorizontal" } }),
      ).toThrow(/same name as an icon/u);
      expect(() => mergeExtras(stratis, { icons: [], aliases: { Dots: "Missing" } })).toThrow(
        /not an icon/u,
      );
    });
  });
});
