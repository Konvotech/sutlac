"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AlertCircle, Refresh01 } from "@konvotech/sutlac-icons";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, } from "./empty.js";
/** A view that failed to load: what went wrong, and a Retry button when `retry` is given. */
function ErrorState({ message, retry, title, retryLabel, bordered = true, size = "default", className, }) {
    const strings = useStrings();
    return (_jsxs(Empty, { "data-slot": "error-state", size: size, className: cn(bordered && "border", className), children: [_jsxs(EmptyHeader, { children: [_jsx(EmptyMedia, { variant: "icon", children: _jsx(AlertCircle, {}) }), _jsx(EmptyTitle, { children: title ?? strings.errorTitle }), _jsx(EmptyDescription, { children: message })] }), retry ? (_jsx(EmptyContent, { children: _jsxs(Button, { variant: "outline", size: size === "sm" ? "sm" : "default", onClick: retry, children: [_jsx(Refresh01, { "data-icon": "inline-start" }), retryLabel ?? strings.retry] }) })) : null] }));
}
export { ErrorState };
