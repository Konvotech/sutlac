import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Check01, X01 } from "@konvotech/sutlac-icons";
import { cn } from "../lib/utils.js";
const STATUS_LABELS = {
    running: "Running",
    failed: "Failed",
    done: "Done",
    cancelled: "Cancelled",
    idle: "Idle",
    unread: "Unread",
    warm: "Warm",
};
const DOT = "block size-2 rounded-full";
function Glyph({ status }) {
    switch (status) {
        case "running":
            // A ring, not a dot. The ripple stops under reduced motion and the ring stays.
            return (_jsxs("span", { className: "relative block size-2.5 text-info", children: [_jsx("span", { className: "absolute inset-0 animate-ping rounded-full border border-current motion-reduce:hidden" }), _jsx("span", { className: "block size-full rounded-full border-2 border-current" })] }));
        case "failed":
            return _jsx(X01, { className: "size-3.5 text-destructive", strokeWidth: 2.5 });
        case "done":
            return _jsx(Check01, { className: "size-3.5 text-success", strokeWidth: 2.5 });
        case "cancelled":
            return _jsx("span", { className: "block size-2 rounded-[2px] bg-muted-foreground/70" });
        case "idle":
            return _jsx("span", { className: cn(DOT, "border border-muted-foreground/70") });
        case "unread":
            return _jsx("span", { className: cn(DOT, "bg-primary") });
        case "warm":
            // Alive but not working: a dot with a steady glow that slowly breathes.
            return (_jsxs("span", { className: "relative block size-2 text-warning", children: [_jsx("span", { className: "absolute -inset-0.5 animate-pulse rounded-full bg-current opacity-40 blur-[2px] motion-reduce:animate-none" }), _jsx("span", { className: "relative block size-full rounded-full bg-current" })] }));
    }
}
/**
 * The state of a row in a list (a run, a chat, a job) as a small glyph in a fixed 16px box, so
 * titles line up whatever the state. Each status has its own shape as well as its own colour,
 * so a list reads without colour vision.
 */
function StatusGlyph({ status, label, className, ...props }) {
    const spoken = label === undefined ? STATUS_LABELS[status] : label;
    return (_jsx("span", { "data-slot": "status-glyph", "data-status": status, ...(spoken ? { role: "img", "aria-label": spoken } : { "aria-hidden": true }), className: cn("inline-grid size-4 shrink-0 place-items-center", className), ...props, children: _jsx(Glyph, { status: status }) }));
}
export { StatusGlyph };
