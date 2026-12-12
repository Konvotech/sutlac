// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Progress, ProgressLabel, ProgressValue } from "./progress.js";

const indicator = () => document.querySelector('[data-slot="progress-indicator"]')!;
const track = () => document.querySelector('[data-slot="progress-track"]')!;

describe("Progress", () => {
  afterEach(cleanup);

  it("is a primary bar with a label and a value by default", () => {
    render(
      <Progress value={40}>
        <ProgressLabel>Plan usage</ProgressLabel>
        <ProgressValue />
      </Progress>,
    );
    const bar = screen.getByRole("progressbar", { name: "Plan usage" });
    expect(bar.getAttribute("aria-valuenow")).toBe("40");
    expect(bar.getAttribute("data-tone")).toBe("default");
    expect(indicator().className.split(" ")).toContain("bg-primary");
  });

  it.each([
    ["success", "bg-success"],
    ["warning", "bg-warning"],
    ["destructive", "bg-destructive"],
    ["muted", "bg-foreground/50"],
  ] as const)("colours the bar with tone=%s", (tone, expected) => {
    render(<Progress value={90} tone={tone} aria-label="Usage" />);
    const classes = indicator().className.split(" ");
    expect(classes).toContain(expected);
    expect(classes).not.toContain("bg-primary");
  });

  it("takes classes for the bar and the track", () => {
    render(
      <Progress
        value={10}
        aria-label="Usage"
        tone="warning"
        indicatorClassName="bg-chart-1"
        trackClassName="h-1 order-3"
      />,
    );
    expect(indicator().className.split(" ")).toContain("bg-chart-1");
    expect(indicator().className.split(" ")).not.toContain("bg-warning");
    expect(track().className.split(" ")).toEqual(expect.arrayContaining(["h-1", "order-3"]));
    expect(track().className.split(" ")).not.toContain("h-1.5");
  });
});
