import { type ReactNode } from "react";
type DocumentTitleOptions = {
    /** Appended to every page title, e.g. the product name: "Files · Acme". */
    suffix?: string;
    /** Placed between the page title and the suffix. */
    separator?: string;
};
/**
 * Sets the suffix that `useDocumentTitle` (and `Page`) append to page titles. Without a provider,
 * the page title is used as it is.
 */
export declare function DocumentTitleProvider({ suffix, separator, children, }: DocumentTitleOptions & {
    children?: ReactNode;
}): import("react").FunctionComponentElement<import("react").ProviderProps<DocumentTitleOptions>>;
/** Joins a page title and the suffix: `formatDocumentTitle("Files", { suffix: "Acme" })`. */
export declare function formatDocumentTitle(title: string, { suffix, separator }?: DocumentTitleOptions): string;
/**
 * Names the browser tab after the page on screen ("Files", or "Files · Acme" inside a
 * `DocumentTitleProvider suffix="Acme"`), and restores the previous title when the page closes.
 * Does nothing for an empty title, and nothing during server rendering.
 */
export declare function useDocumentTitle(title: string | null | undefined): void;
export {};
