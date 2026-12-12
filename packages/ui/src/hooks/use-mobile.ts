import { useMediaQuery } from "./use-media-query.js";

const MOBILE_BREAKPOINT = 768;

/**
 * True below `breakpoint` (768px by default, Tailwind's `md`). The answer is right on the first
 * client render: it is read from `window.matchMedia` synchronously, so an app doesn't paint the
 * desktop layout on a phone first. On the server and during hydration it is `false`. Where
 * `window.matchMedia` is missing (jsdom) it compares `window.innerWidth` and follows `resize`.
 */
export function useIsMobile(breakpoint: number = MOBILE_BREAKPOINT): boolean {
  return useMediaQuery(`(max-width: ${breakpoint - 1}px)`, () => window.innerWidth < breakpoint);
}
