"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ChevronLeft, ChevronRight } from "@konvotech/sutlac-icons";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
/** The pages of a list of `total` rows, `pageSize` to a page: `{ pages, from, to }`, from 1. */
function getPageRange(page, pageSize, total) {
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
function RangePagination({ page: pageProp, pageSize, total, onPageChange, labels: labelsProp, hideOnSinglePage = false, disabled = false, bordered = true, className, ...props }) {
    const strings = useStrings();
    const labels = {
        previous: labelsProp?.previous ?? strings.previous,
        next: labelsProp?.next ?? strings.next,
        noResults: labelsProp?.noResults ?? strings.noResults,
        pageRange: labelsProp?.pageRange ?? strings.pageRange,
        pageOf: labelsProp?.pageOf ?? strings.pageOf,
        pagination: labelsProp?.pagination ?? strings.pagination,
    };
    const { page, pages, from, to } = getPageRange(pageProp, pageSize, total);
    if (hideOnSinglePage && pages <= 1)
        return null;
    return (_jsxs("nav", { "data-slot": "range-pagination", "aria-label": labels.pagination, className: cn("flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground", bordered && "border-t pt-4", className), ...props, children: [_jsx("span", { "data-slot": "range-pagination-range", "aria-live": "polite", className: "tabular-nums", children: total > 0 ? labels.pageRange(from, to, total) : labels.noResults }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsxs(Button, { "data-slot": "range-pagination-previous", variant: "outline", size: "sm", disabled: disabled || page <= 1, onClick: () => onPageChange(page - 1), children: [_jsx(ChevronLeft, { "data-icon": "inline-start", "aria-hidden": "true" }), labels.previous] }), _jsx("span", { "data-slot": "range-pagination-page", className: "min-w-16 text-center tabular-nums", children: labels.pageOf(page, pages) }), _jsxs(Button, { "data-slot": "range-pagination-next", variant: "outline", size: "sm", disabled: disabled || page >= pages, onClick: () => onPageChange(page + 1), children: [labels.next, _jsx(ChevronRight, { "data-icon": "inline-end", "aria-hidden": "true" })] })] })] }));
}
export { getPageRange, RangePagination };
