// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Badge, BadgeDot } from "./badge.js";

const theme = readFileSync(join(__dirname, "../../css/theme.css"), "utf8");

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
  ] as const)("has a %s tone", (variant, background, text) => {
    render(<Badge variant={variant}>Status</Badge>);
    expect(screen.getByText("Status").className.split(" ")).toEqual(
      expect.arrayContaining([background, text]),
    );
  });

  it("defines the success and info tokens for both themes", () => {
    for (const token of ["success", "success-foreground", "info", "info-foreground"]) {
      expect(theme.match(new RegExp(`^\\s+--${token}: #[0-9a-f]{6};$`, "gm"))).toHaveLength(2);
      expect(theme).toContain(`--color-${token}: var(--${token});`);
    }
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
