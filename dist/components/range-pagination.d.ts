import * as React from "react";
/** RangePagination's strings; each defaults to the `StringsProvider` string of the same name. */
type RangePaginationLabels = {
    /** The previous button. */
    previous: string;
    /** The next button. */
    next: string;
    /** Shown instead of the range when `total` is 0. */
    noResults: string;
    /** The rows on this page: "1–20 of 143". */
    pageRange: (from: number, to: number, total: number) => string;
    /** The page between the buttons: "1 / 8". */
    pageOf: (page: number, pages: number) => string;
    /** The `nav` landmark's accessible name. */
    pagination: string;
};
type RangePaginationProps = Omit<React.ComponentProps<"nav">, "children" | "onChange"> & {
    /** The page on screen, from 1. */
    page: number;
    /** Rows per page. */
    pageSize: number;
    /** Rows in the whole list. */
    total: number;
    /** Called with the page to show when the member presses previous or next. */
    onPageChange: (page: number) => void;
    /** Overrides the strings for this one (the `StringsProvider` strings otherwise). */
    labels?: Partial<RangePaginationLabels>;
    /** Renders nothing while everything fits on one page. */
    hideOnSinglePage?: boolean;
    /** Disables both buttons, e.g. while the next page loads. */
    disabled?: boolean;
    /** `false` drops the rule and the space above it, for a footer that has its own frame. */
    bordered?: boolean;
};
/** The pages of a list of `total` rows, `pageSize` to a page: `{ pages, from, to }`, from 1. */
declare function getPageRange(page: number, pageSize: number, total: number): {
    page: number;
    pages: number;
    from: number;
    to: number;
};
/**
 * Count-based paging under a list: "1–20 of 143" and previous/next buttons around "1 / 8", for
 * an API that pages by offset. `Pagination` is the link-based one, for pages with their own URL.
 */
declare function RangePagination({ page: pageProp, pageSize, total, onPageChange, labels: labelsProp, hideOnSinglePage, disabled, bordered, className, ...props }: RangePaginationProps): React.JSX.Element | null;
export { getPageRange, RangePagination, type RangePaginationLabels, type RangePaginationProps };
