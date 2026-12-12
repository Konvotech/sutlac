import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// The chart palette is categorical: five hues that have to be told apart from the surface they
// are drawn on. This checks the contrast part; hue order and colour-blind separation were
// checked when the palette was chosen (blue, orange, teal, violet, magenta: adjacent pairs are
// at least ΔE 12 apart under protanopia and deuteranopia in both themes).

const theme = readFileSync(fileURLToPath(new URL("../css/theme.css", import.meta.url)), "utf8");

function block(selector: string): Record<string, string> {
  const start = theme.indexOf(`\n${selector} {`);
  expect(start, selector).toBeGreaterThan(-1);
  const body = theme.slice(start, theme.indexOf("\n}", start));
  return Object.fromEntries(
    [...body.matchAll(/^\s+--([\w-]+):\s*([^;]+);/gm)].map((match) => [match[1]!, match[2]!]),
  );
}

function luminance(hex: string): number {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  expect(match, `${hex} is a six-digit hex colour`).not.toBeNull();
  const [r, g, b] = [0, 2, 4].map((at) => {
    const channel = Number.parseInt(match![1]!.slice(at, at + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light! + 0.05) / (dark! + 0.05);
}

const CHART_TOKENS = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"];

describe("chart palette", () => {
  it.each([
    ["light", ":root"],
    ["dark", ".dark"],
  ])("is at least 3:1 against the %s page, card and popover", (_, selector) => {
    const tokens = block(selector);
    for (const name of CHART_TOKENS) {
      for (const surface of ["background", "card", "popover"]) {
        const ratio = contrast(tokens[name]!, tokens[surface]!);
        expect(ratio, `--${name} on --${surface} (${selector})`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("has five distinct colours per theme, stepped differently for dark", () => {
    const light = block(":root");
    const dark = block(".dark");
    expect(new Set(CHART_TOKENS.map((name) => light[name])).size).toBe(5);
    expect(new Set(CHART_TOKENS.map((name) => dark[name])).size).toBe(5);
    for (const name of CHART_TOKENS) expect(dark[name]).not.toBe(light[name]);
  });
});
