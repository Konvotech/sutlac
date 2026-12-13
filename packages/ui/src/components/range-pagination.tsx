"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "@konvotech/sutlac-icons";

import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";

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
function getPageRange(page: number, pageSize: number, total: number) {
  const size = Math.max(1, pageSize);
  const count = Math.max(0, total);
  const pages = Math.max(1, Math.ceil(count / size));
  const current = Math.min(Math.max(1, page), pages);
  const from = count === 0 ? 0 : (current - 1) * size + 1;
  const to = Math.min(current * size, count);
  return { page: current, pages, from, to };
}

/**
 * Count-based paging under a list: "1–20 of 143" and previous/next buttons around "1 / 8", for
 * an API that pages by offset. `Pagination` is the link-based one, for pages with their own URL.
 */
function RangePagination({
  page: pageProp,
  pageSize,
  total,
  onPageChange,
  labels: labelsProp,
  hideOnSinglePage = false,
  disabled = false,
  bordered = true,
  className,
  ...props
}: RangePaginationProps) {
  const strings = useStrings();
  const labels: RangePaginationLabels = {
    previous: labelsProp?.previous ?? strings.previous,
    next: labelsProp?.next ?? strings.next,
    noResults: labelsProp?.noResults ?? strings.noResults,
    pageRange: labelsProp?.pageRange ?? strings.pageRange,
    pageOf: labelsProp?.pageOf ?? strings.pageOf,
    pagination: labelsProp?.pagination ?? strings.pagination,
  };
  const { page, pages, from, to } = getPageRange(pageProp, pageSize, total);
  if (hideOnSinglePage && pages <= 1) return null;
  return (
    <nav
      data-slot="range-pagination"
      aria-label={labels.pagination}
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground",
        bordered && "border-t pt-4",
        className,
      )}
      {...props}
    >
      <span data-slot="range-pagination-range" aria-live="polite" className="tabular-nums">
        {total > 0 ? labels.pageRange(from, to, total) : labels.noResults}
      </span>
      <div className="flex items-center gap-2">
        <Button
          data-slot="range-pagination-previous"
          variant="outline"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft data-icon="inline-start" aria-hidden="true" />
          {labels.previous}
        </Button>
        <span data-slot="range-pagination-page" className="min-w-16 text-center tabular-nums">
          {labels.pageOf(page, pages)}
        </span>
        <Button
          data-slot="range-pagination-next"
          variant="outline"
          size="sm"
          disabled={disabled || page >= pages}
          onClick={() => onPageChange(page + 1)}
        >
          {labels.next}
          <ChevronRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}

export { getPageRange, RangePagination, type RangePaginationLabels, type RangePaginationProps };
