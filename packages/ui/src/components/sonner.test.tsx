// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { toast, Toaster } from "./sonner.js";

function mockColorScheme(dark: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: dark && query === "(prefers-color-scheme: dark)",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    })),
  });
}

async function renderedTheme() {
  toast("Hello");
  await screen.findByText("Hello");
  return document.querySelector("[data-sonner-toaster]")?.getAttribute("data-sonner-theme");
}

describe("Toaster", () => {
  beforeEach(() => mockColorScheme(true));

  afterEach(() => {
    toast.dismiss();
    cleanup();
    vi.restoreAllMocks();
  });

  it("follows the system theme without a theme provider", async () => {
    render(<Toaster />);
    expect(await renderedTheme()).toBe("dark");
  });

  it("uses the theme prop", async () => {
    render(<Toaster theme="light" />);
    expect(await renderedTheme()).toBe("light");
  });

  describe("offsets", () => {
    async function offsets() {
      toast("Hello");
      await screen.findByText("Hello");
      const toaster = document.querySelector<HTMLElement>("[data-sonner-toaster]")!;
      const read = (prefix: string) =>
        Object.fromEntries(
          ["top", "right", "bottom", "left"].map((side) => [
            side,
            toaster.style.getPropertyValue(`--${prefix}-${side}`),
          ]),
        );
      return { offset: read("offset"), mobile: read("mobile-offset") };
    }

    it("measures sonner's default offsets from the safe area", async () => {
      render(<Toaster />);
      const { offset, mobile } = await offsets();
      expect(offset).toEqual({
        top: "calc(env(safe-area-inset-top, 0px) + 24px)",
        right: "calc(env(safe-area-inset-right, 0px) + 24px)",
        bottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)",
        left: "calc(env(safe-area-inset-left, 0px) + 24px)",
      });
      expect(mobile.top).toBe("calc(env(safe-area-inset-top, 0px) + 16px)");
      expect(mobile.left).toBe("calc(env(safe-area-inset-left, 0px) + 16px)");
    });

    it("adds the safe area to the offsets the app passes", async () => {
      render(<Toaster offset={{ top: 16 }} mobileOffset="0.75rem" />);
      const { offset, mobile } = await offsets();
      expect(offset.top).toBe("calc(env(safe-area-inset-top, 0px) + 16px)");
      expect(offset.bottom).toBe("calc(env(safe-area-inset-bottom, 0px) + 24px)");
      expect(mobile.top).toBe("calc(env(safe-area-inset-top, 0px) + 0.75rem)");
      expect(mobile.right).toBe("calc(env(safe-area-inset-right, 0px) + 0.75rem)");
    });

    it("passes the offsets through unchanged with safeArea={false}", async () => {
      render(<Toaster safeArea={false} offset={{ top: 16 }} />);
      const { offset, mobile } = await offsets();
      expect(offset.top).toBe("16px");
      expect(offset.bottom).toBe("24px");
      expect(mobile.top).toBe("16px");
    });
  });
});
