// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { animateFlip, motionDuration } from "./motion.js";

function rect(left: number, top: number, width: number, height: number): DOMRect {
  return {
    bottom: top + height,
    height,
    left,
    right: left + width,
    top,
    width,
    x: left,
    y: top,
    toJSON: () => ({}),
  };
}

describe("motion helpers", () => {
  afterEach(() => vi.restoreAllMocks());

  it("parses millisecond and second duration tokens", () => {
    expect(motionDuration("180ms", 1)).toBe(180);
    expect(motionDuration("0.28s", 1)).toBe(280);
    expect(motionDuration("", 180)).toBe(180);
  });

  it("animates a layout change from the previous rectangle", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: false }),
    });
    const element = document.createElement("div");
    const getBoundingClientRect = vi.spyOn(element, "getBoundingClientRect");
    const animation = { cancel: vi.fn() } as unknown as Animation;
    const animate = vi.fn().mockReturnValue(animation);
    Object.defineProperty(element, "animate", { configurable: true, value: animate });

    expect(
      animateFlip(element, rect(10, 10, 100, 50), rect(20, 40, 200, 100), {
        duration: 180,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        scale: true,
      }),
    ).toBe(animation);
    expect(getBoundingClientRect).not.toHaveBeenCalled();
    expect(animate).toHaveBeenCalledWith(
      [
        { transform: "translate(-10px, -30px) scale(0.5, 0.5)" },
        { transform: "translate(0, 0) scale(1, 1)" },
      ],
      { duration: 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  });

  it("skips geometric motion when reduced motion is requested", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: true }),
    });
    const element = document.createElement("div");
    const animate = vi.fn();
    Object.defineProperty(element, "animate", { configurable: true, value: animate });

    expect(
      animateFlip(element, rect(0, 0, 100, 50), rect(20, 40, 200, 100), {
        duration: 180,
        easing: "ease-in-out",
      }),
    ).toBeUndefined();
    expect(animate).not.toHaveBeenCalled();
  });
});
