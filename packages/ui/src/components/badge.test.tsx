// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Badge, BadgeDot } from "./badge.js";

const theme = readFileSync(join(__dirname, "../../css/theme.css"), "utf8");

const TONE_TOKENS = ["success", "info", "merged", "warm"];

/** The custom properties of a theme block (`:root` or `.dark`). */
function block(selector: string): Record<string, string> {
  const start = theme.indexOf(`\n${selector} {`);
  const body = theme.slice(start, theme.indexOf("\n}", start));
  return Object.fromEntries(
    [...body.matchAll(/^\s+--([\w-]+):\s*([^;]+);/gm)].map((match) => [match[1]!, match[2]!]),
  );
}

function rgb(hex: string): number[] {
  expect(hex, "a six-digit hex colour").toMatch(/^#[0-9a-f]{6}$/i);
  return [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255);
}

/** `amount` of `top` over `base`, as a hex colour. */
function mix(base: string, top: string, amount: number): string {
  const [a, b] = [rgb(base), rgb(top)];
  return `#${a
    .map((channel, index) => Math.round((channel * (1 - amount) + b[index]! * amount) * 255))
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("")}`;
}

function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light! + 0.05) / (dark! + 0.05);
}

describe("Badge", () => {
  afterEach(cleanup);

  it("renders the existing variants as before, without a dot", () => {
    render(<Badge variant="secondary">Draft</Badge>);
    const badge = screen.getByText("Draft");
    expect(badge.getAttribute("data-slot")).toBe("badge");
    expect(badge.className).toContain("bg-secondary");
    expect(badge.querySelector('[data-slot="badge-dot"]')).toBeNull();
  });

  it.each([
    ["success", "bg-success/12", "text-success-foreground"],
    ["warning", "bg-warning/15", "text-warning-foreground"],
    ["info", "bg-info/12", "text-info-foreground"],
    ["merged", "bg-merged/12", "text-merged-foreground"],
    ["warm", "bg-warm/12", "text-warm-foreground"],
  ] as const)("has a %s tone", (variant, background, text) => {
    render(<Badge variant={variant}>Status</Badge>);
    expect(screen.getByText("Status").className.split(" ")).toEqual(
      expect.arrayContaining([background, text]),
    );
  });

  it("defines the success, info, merged and warm tokens for both themes", () => {
    for (const token of TONE_TOKENS.flatMap((tone) => [tone, `${tone}-foreground`])) {
      expect(theme.match(new RegExp(`^\\s+--${token}: #[0-9a-f]{6};$`, "gm"))).toHaveLength(2);
      expect(theme).toContain(`--color-${token}: var(--${token});`);
    }
  });

  it.each([
    ["light", ":root"],
    ["dark", ".dark"],
  ])(
    "keeps every tone's text at 4.5:1 on its tint over the %s page and card, hovered too",
    (_, selector) => {
      const tokens = block(selector);
      for (const tone of TONE_TOKENS) {
        for (const surface of ["background", "card"]) {
          // The hover tint (20%) is the strongest the badge draws.
          const tint = mix(tokens[surface]!, tokens[tone]!, 0.2);
          const ratio = contrast(tokens[`${tone}-foreground`]!, tint);
          expect(ratio, `--${tone}-foreground on --${tone} over --${surface}`).toBeGreaterThan(4.5);
        }
      }
    },
  );

  it('is 20px by default and 24px with size="lg"', () => {
    render(
      <>
        <Badge>Default</Badge>
        <Badge size="lg" variant="merged" dot>
          Merged
        </Badge>
      </>,
    );
    const small = screen.getByText("Default");
    expect(small.className.split(" ")).toEqual(expect.arrayContaining(["h-5", "px-2"]));
    expect(small.getAttribute("data-size")).toBe("default");
    const large = screen.getByText("Merged");
    const classes = large.className.split(" ");
    expect(classes).toEqual(expect.arrayContaining(["h-6", "px-2.5", "[&>svg]:size-3.5!"]));
    expect(classes).not.toContain("h-5");
    expect(classes).not.toContain("[&>svg]:size-3!");
    expect(large.getAttribute("data-size")).toBe("lg");
    expect(large.getAttribute("data-variant")).toBe("merged");
    expect(large.querySelector('[data-slot="badge-dot"]')).not.toBeNull();
  });

  it("shows a decorative dot before the label, pulsing on request", () => {
    render(
      <>
        <Badge variant="success" dot>
          Done
        </Badge>
        <Badge variant="info" dot="pulse">
          Running
        </Badge>
      </>,
    );
    const done = screen.getByText("Done");
    const dot = done.querySelector('[data-slot="badge-dot"]')!;
    expect(done.firstElementChild).toBe(dot);
    expect(dot.getAttribute("aria-hidden")).toBe("true");
    expect(dot.className.split(" ")).toEqual(
      expect.arrayContaining(["size-1.5", "rounded-full", "bg-current"]),
    );
    expect(dot.className).not.toContain("animate-pulse");
    expect(done.className.split(" ")).toContain("gap-1.5");
    const running = screen.getByText("Running").querySelector('[data-slot="badge-dot"]')!;
    expect(running.className.split(" ")).toEqual(
      expect.arrayContaining(["animate-pulse", "motion-reduce:animate-none"]),
    );
  });

  it("keeps the dot when rendered as a link, and exports the dot on its own", () => {
    render(
      <>
        <Badge variant="warning" dot render={<a href="/runs" />}>
          Waiting
        </Badge>
        <BadgeDot data-testid="lone" className="text-destructive" />
      </>,
    );
    const link = screen.getByRole("link", { name: "Waiting" });
    expect(link.querySelector('[data-slot="badge-dot"]')).not.toBeNull();
    expect(screen.getByTestId("lone").className).toContain("text-destructive");
  });
});
