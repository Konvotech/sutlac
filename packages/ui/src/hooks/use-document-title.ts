import { createContext, createElement, useContext, useEffect, type ReactNode } from "react";

type DocumentTitleOptions = {
  /** Appended to every page title, e.g. the product name: "Files · Acme". */
  suffix?: string;
  /** Placed between the page title and the suffix. */
  separator?: string;
};

const DocumentTitleContext = createContext<DocumentTitleOptions>({});

/**
 * Sets the suffix that `useDocumentTitle` (and `Page`) append to page titles. Without a provider,
 * the page title is used as it is.
 */
export function DocumentTitleProvider({
  suffix,
  separator = " · ",
  children,
}: DocumentTitleOptions & { children?: ReactNode }) {
  return createElement(DocumentTitleContext.Provider, { value: { suffix, separator } }, children);
}

/** Joins a page title and the suffix: `formatDocumentTitle("Files", { suffix: "Acme" })`. */
export function formatDocumentTitle(
  title: string,
  { suffix, separator = " · " }: DocumentTitleOptions = {},
): string {
  return suffix ? `${title}${separator}${suffix}` : title;
}

/**
 * Names the browser tab after the page on screen ("Files", or "Files · Acme" inside a
 * `DocumentTitleProvider suffix="Acme"`), and restores the previous title when the page closes.
 * Does nothing for an empty title, and nothing during server rendering.
 */
export function useDocumentTitle(title: string | null | undefined) {
  const { suffix, separator } = useContext(DocumentTitleContext);
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = formatDocumentTitle(title, { suffix, separator });
    return () => {
      document.title = previous;
    };
  }, [title, suffix, separator]);
}
