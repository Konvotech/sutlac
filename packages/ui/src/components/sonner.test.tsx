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
});
