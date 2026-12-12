// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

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

  it("has ghost and pill variants for toolbars and filter chips", () => {
    render(
      <>
        <Toggle variant="ghost" aria-label="Open a pull request">
          PR
        </Toggle>
        <Toggle variant="pill" size="sm" defaultPressed>
          Open
        </Toggle>
      </>,
    );
    const ghost = screen.getByRole("button", { name: "Open a pull request" }).className.split(" ");
    expect(ghost).toEqual(
      expect.arrayContaining([
        "text-muted-foreground",
        "aria-pressed:bg-transparent",
        "aria-pressed:text-foreground",
      ]),
    );
    expect(ghost).not.toContain("aria-pressed:bg-toggle-active");
    const pill = screen.getByRole("button", { name: "Open" }).className.split(" ");
    expect(pill).toEqual(
      expect.arrayContaining([
        "rounded-full",
        "px-3",
        "h-8",
        "aria-pressed:bg-primary",
        "aria-pressed:text-primary-foreground",
      ]),
    );
    expect(pill).not.toContain("px-2.5");
    expect(pill).not.toContain("rounded-md");
    expect(pill).not.toContain("aria-pressed:bg-toggle-active");
  });

  describe('ToggleGroup type="single"', () => {
    type Range = "day" | "week" | "month";

    function Ranges(props: {
      value?: Range | null;
      defaultValue?: Range;
      onValueChange?: (value: Range) => void;
    }) {
      return (
        <ToggleGroup<Range> type="single" aria-label="Range" variant="pill" {...props}>
          <ToggleGroupItem<Range> value="day">Day</ToggleGroupItem>
          <ToggleGroupItem<Range> value="week">Week</ToggleGroupItem>
          <ToggleGroupItem<Range> value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      );
    }
    const pressed = () =>
      screen
        .getAllByRole("button")
        .filter((button) => button.getAttribute("aria-pressed") === "true")
        .map((button) => button.textContent);

    it("takes and reports one value, not an array", () => {
      const onValueChange = vi.fn<(value: Range) => void>();
      render(<Ranges defaultValue="day" onValueChange={onValueChange} />);
      expect(pressed()).toEqual(["Day"]);
      fireEvent.click(screen.getByRole("button", { name: "Week" }));
      expect(onValueChange).toHaveBeenLastCalledWith("week", expect.anything());
      expect(pressed()).toEqual(["Week"]);
      expect(screen.getByRole("button", { name: "Week" }).className).toContain("rounded-full");
    });

    it("keeps one pressed: pressing the pressed item again changes nothing", () => {
      const onValueChange = vi.fn();
      render(<Ranges defaultValue="week" onValueChange={onValueChange} />);
      fireEvent.click(screen.getByRole("button", { name: "Week" }));
      expect(onValueChange).not.toHaveBeenCalled();
      expect(pressed()).toEqual(["Week"]);
    });

    it("follows a controlled value, and may start with none pressed", () => {
      const onValueChange = vi.fn();
      const { rerender } = render(<Ranges value={null} onValueChange={onValueChange} />);
      expect(pressed()).toEqual([]);
      fireEvent.click(screen.getByRole("button", { name: "Month" }));
      expect(onValueChange).toHaveBeenLastCalledWith("month", expect.anything());
      // Controlled: nothing changes until the parent passes the new value.
      expect(pressed()).toEqual([]);
      rerender(<Ranges value="month" onValueChange={onValueChange} />);
      expect(pressed()).toEqual(["Month"]);
      fireEvent.click(screen.getByRole("button", { name: "Month" }));
      expect(onValueChange).toHaveBeenCalledTimes(1);
    });

    it("leaves the array API as it was", () => {
      const onValueChange = vi.fn();
      render(
        <ToggleGroup
          aria-label="Marks"
          multiple
          defaultValue={["bold"]}
          onValueChange={onValueChange}
        >
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        </ToggleGroup>,
      );
      fireEvent.click(screen.getByRole("button", { name: "Italic" }));
      expect(onValueChange).toHaveBeenLastCalledWith(["bold", "italic"], expect.anything());
      fireEvent.click(screen.getByRole("button", { name: "Bold" }));
      fireEvent.click(screen.getByRole("button", { name: "Italic" }));
      expect(onValueChange).toHaveBeenLastCalledWith([], expect.anything());
    });
  });
});
