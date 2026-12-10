// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Toggle } from "./toggle.js";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group.js";

const theme = readFileSync(join(__dirname, "../../css/theme.css"), "utf8");

function rule(selector: string): string {
  const start = theme.indexOf(`\n${selector} {`);
  expect(start).toBeGreaterThan(-1);
  return theme.slice(start, theme.indexOf("\n}", start));
}

describe("Toggle", () => {
  afterEach(cleanup);

  it("toggles its pressed state", () => {
    render(<Toggle aria-label="Star">Star</Toggle>);
    const toggle = screen.getByRole("button", { name: "Star" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
  });

  it("marks the pressed state with the translucent toggle-active token, not bg-muted", () => {
    render(<Toggle aria-label="Star" defaultPressed />);
    const classes = screen.getByRole("button", { name: "Star" }).className.split(" ");
    expect(classes).toContain("aria-pressed:bg-toggle-active");
    expect(classes).not.toContain("aria-pressed:bg-muted");
  });
});

describe("ToggleGroup", () => {
  afterEach(cleanup);

  it("marks the chosen item with the toggle-active token", () => {
    render(
      <ToggleGroup aria-label="Reasoning" defaultValue={["high"]} variant="outline" spacing={0}>
        <ToggleGroupItem value="low">Low</ToggleGroupItem>
        <ToggleGroupItem value="high">High</ToggleGroupItem>
      </ToggleGroup>,
    );
    const high = screen.getByRole("button", { name: "High" });
    expect(high.getAttribute("aria-pressed")).toBe("true");
    expect(high.className).toContain("aria-pressed:bg-toggle-active");
    expect(high.className.split(" ")).not.toContain("aria-pressed:bg-muted");
    expect(high.className.split(" ")).not.toContain("data-[state=on]:bg-muted");
    fireEvent.click(screen.getByRole("button", { name: "Low" }));
    expect(screen.getByRole("button", { name: "Low" }).getAttribute("aria-pressed")).toBe("true");
    expect(high.getAttribute("aria-pressed")).toBe("false");
  });

  it("defines toggle-active as a translucent foreground for both themes, stronger in dark", () => {
    const share = (selector: string) =>
      Number(
        /--toggle-active: color-mix\(in oklab, var\(--foreground\) (\d+)%, transparent\)/.exec(
          rule(selector),
        )?.[1],
      );
    expect(share(":root")).toBeGreaterThan(0);
    expect(share(".dark")).toBeGreaterThan(share(":root"));
    expect(theme).toContain("--color-toggle-active: var(--toggle-active);");
  });
});
