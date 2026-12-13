import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../lib/utils.js";
import { Spinner } from "./spinner.js";
/** Fills the viewport with a centred spinner while the app or a route loads. */
function FullPageSpinner({ label = "Loading", className }) {
    return (_jsxs("div", { "data-slot": "full-page-spinner", role: "status", className: cn("flex min-h-svh items-center justify-center text-muted-foreground", className), children: [_jsx(Spinner, { className: "size-5", role: undefined, "aria-label": undefined, "aria-hidden": true }), _jsx("span", { className: "sr-only", children: label })] }));
}
export { FullPageSpinner };
