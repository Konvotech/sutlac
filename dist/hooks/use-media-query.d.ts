/**
 * Whether the media query matches, read synchronously on the first client render (no flash of the
 * other layout) and kept current. `fallback` is the answer where the query can't be evaluated:
 * on the server, during hydration, and where `window.matchMedia` is missing (jsdom). It may be a
 * function, which is called on every read on the client (so it can look at `window`).
 */
export declare function useMediaQuery(query: string, fallback?: boolean | (() => boolean)): boolean;
