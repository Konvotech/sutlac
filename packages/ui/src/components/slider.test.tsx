// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Slider } from "./slider.js";

describe("Slider", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("renders one thumb per value", () => {
    const { container } = render(<Slider aria-label="Range" defaultValue={[25, 75]} />);

    expect(container.querySelector('[data-slot="slider"]')).not.toBeNull();
    expect(container.querySelector('[data-slot="slider-track"]')).not.toBeNull();
    expect(container.querySelector('[data-slot="slider-range"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-slot="slider-thumb"]')).toHaveLength(2);
    expect(
      // The thumbs stay visibility:hidden until measured, which jsdom never does.
      screen
        .getAllByRole("slider", { hidden: true })
        .map((input) => input.getAttribute("aria-valuenow")),
    ).toEqual(["25", "75"]);
  });

  it("changes the value with the keyboard", () => {
    const onValueChange = vi.fn();
    render(
      <Slider aria-label="Volume" defaultValue={[50]} step={5} onValueChange={onValueChange} />,
    );

    const input = screen.getByRole("slider", { hidden: true });
    fireEvent.keyDown(input, { key: "ArrowRight" });

    expect(onValueChange).toHaveBeenCalled();
    const value = onValueChange.mock.calls.at(-1)![0];
    expect(Array.isArray(value) ? value[0] : value).toBe(55);
    expect(input.getAttribute("aria-valuenow")).toBe("55");
  });
});
