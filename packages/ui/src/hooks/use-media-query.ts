import * as React from "react";

function canMatchMedia() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function";
}

/**
 * Whether the media query matches, read synchronously on the first client render (no flash of the
 * other layout) and kept current. `fallback` is the answer where the query can't be evaluated:
 * on the server, during hydration, and where `window.matchMedia` is missing (jsdom). It may be a
 * function, which is called on every read on the client (so it can look at `window`).
 */
export function useMediaQuery(query: string, fallback: boolean | (() => boolean) = false): boolean {
  const fallbackRef = React.useRef(fallback);
  fallbackRef.current = fallback;

  const subscribe = React.useCallback(
    (onChange: () => void) => {
      if (!canMatchMedia()) {
        // No matchMedia: a function fallback usually reads the window size, so follow resizes.
        window.addEventListener("resize", onChange);
        return () => window.removeEventListener("resize", onChange);
      }
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = React.useCallback(() => {
    if (canMatchMedia()) return window.matchMedia(query).matches;
    const value = fallbackRef.current;
    return typeof value === "function" ? value() : value;
  }, [query]);

  const getServerSnapshot = React.useCallback(() => {
    const value = fallbackRef.current;
    return typeof value === "function" ? false : value;
  }, []);

  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
