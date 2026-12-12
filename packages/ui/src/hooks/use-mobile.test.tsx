// @vitest-environment jsdom
import { act, cleanup, render, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useMediaQuery } from "./use-media-query.js";
import { useIsMobile } from "./use-mobile.js";

type Listener = () => void;

/** A matchMedia whose `(max-width: Npx)` queries follow `state.width`. */
function mockMatchMedia(state: { width: number }) {
  const listeners = new Set<Listener>();
  const matchMedia = vi.fn((query: string) => {
    const max = /max-width:\s*(\d+)px/.exec(query);
    return {
      media: query,
      get matches() {
        return max ? state.width <= Number(max[1]) : query.includes("coarse");
      },
      addEventListener: (_: string, listener: Listener) => listeners.add(listener),
      removeEventListener: (_: string, listener: Listener) => listeners.delete(listener),
    };
  });
  Object.defineProperty(window, "matchMedia", { configurable: true, value: matchMedia });
  return {
    matchMedia,
    listeners,
    resize(width: number) {
      state.width = width;
      for (const listener of listeners) listener();
    },
  };
}

describe("useIsMobile", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    Reflect.deleteProperty(window, "matchMedia");
  });

  it("is right on the first render, with no desktop frame on a phone", () => {
    mockMatchMedia({ width: 390 });
    const seen: boolean[] = [];
    function Probe() {
      seen.push(useIsMobile());
      return null;
    }
    render(<Probe />);
    expect(seen.length).toBeGreaterThan(0);
    expect(seen.every((value) => value === true)).toBe(true);
  });

  it("follows the media query and unsubscribes on unmount", () => {
    const media = mockMatchMedia({ width: 1280 });
    const { result, unmount } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
    expect(media.matchMedia).toHaveBeenCalledWith("(max-width: 767px)");
    act(() => media.resize(500));
    expect(result.current).toBe(true);
    act(() => media.resize(768));
    expect(result.current).toBe(false);
    unmount();
    expect(media.listeners.size).toBe(0);
  });

  it("takes another breakpoint", () => {
    mockMatchMedia({ width: 900 });
    expect(renderHook(() => useIsMobile(1024)).result.current).toBe(true);
    expect(renderHook(() => useIsMobile()).result.current).toBe(false);
  });

  it("reads the window width where matchMedia is missing, and follows resize", () => {
    const width = vi.spyOn(window, "innerWidth", "get").mockReturnValue(390);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
    width.mockReturnValue(1280);
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });
    expect(result.current).toBe(false);
  });

  it("is false on the server", () => {
    mockMatchMedia({ width: 390 });
    function Probe() {
      return <span>{String(useIsMobile())}</span>;
    }
    expect(renderToString(<Probe />)).toContain("false");
  });
});

describe("useMediaQuery", () => {
  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(window, "matchMedia");
  });

  it("returns the fallback without matchMedia and the match with it", () => {
    expect(renderHook(() => useMediaQuery("(pointer: coarse)")).result.current).toBe(false);
    expect(renderHook(() => useMediaQuery("(pointer: coarse)", true)).result.current).toBe(true);
    mockMatchMedia({ width: 1280 });
    expect(renderHook(() => useMediaQuery("(pointer: coarse)")).result.current).toBe(true);
    expect(renderHook(() => useMediaQuery("(max-width: 100px)", true)).result.current).toBe(false);
  });
});
