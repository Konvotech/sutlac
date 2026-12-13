"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import { ChevronLeft, ChevronRight, DotHorizontal } from "@konvotech/sutlac-icons";
function Pagination({ className, ...props }) {
    return (_jsx("nav", { role: "navigation", "aria-label": "pagination", "data-slot": "pagination", className: cn("mx-auto flex w-full justify-center", className), ...props }));
}
function PaginationContent({ className, ...props }) {
    return (_jsx("ul", { "data-slot": "pagination-content", className: cn("flex items-center gap-1", className), ...props }));
}
function PaginationItem({ ...props }) {
    return _jsx("li", { "data-slot": "pagination-item", ...props });
}
function PaginationLink({ className, isActive, size = "icon", ...props }) {
    return (_jsx(Button, { variant: isActive ? "outline" : "ghost", size: size, className: cn(className), nativeButton: false, render: _jsx("a", { "aria-current": isActive ? "page" : undefined, "data-slot": "pagination-link", "data-active": isActive, ...props }) }));
}
function PaginationPrevious({ className, text, ...props }) {
    const strings = useStrings();
    return (_jsxs(PaginationLink, { "aria-label": strings.previousPage, size: "default", className: cn("pl-2!", className), ...props, children: [_jsx(ChevronLeft, { "data-icon": "inline-start" }), _jsx("span", { className: "hidden sm:block", children: text ?? strings.previous })] }));
}
function PaginationNext({ className, text, ...props }) {
    const strings = useStrings();
    return (_jsxs(PaginationLink, { "aria-label": strings.nextPage, size: "default", className: cn("pr-2!", className), ...props, children: [_jsx("span", { className: "hidden sm:block", children: text ?? strings.next }), _jsx(ChevronRight, { "data-icon": "inline-end" })] }));
}
function PaginationEllipsis({ className, ...props }) {
    const strings = useStrings();
    return (_jsxs("span", { "aria-hidden": true, "data-slot": "pagination-ellipsis", className: cn("flex size-9 items-center justify-center [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [_jsx(DotHorizontal, {}), _jsx("span", { className: "sr-only", children: strings.morePages })] }));
}
export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, };
