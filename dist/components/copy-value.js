"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Check01 as Check, CopyLeft as Copy } from "@konvotech/sutlac-icons";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { toast } from "./sonner.js";
/**
 * A value that copies itself when clicked: a branch name, an id, a command. It reads as the
 * text it sits in (give it `font-mono` or a colour with `className`), shows a copy glyph, and
 * confirms with a toast and a check mark.
 */
function CopyValue({ value, children, label: labelProp, copiedMessage: copiedMessageProp, errorMessage: errorMessageProp, icon, hint = true, notify = true, onCopy, onClick, className, ...props }) {
    const strings = useStrings();
    const label = labelProp ?? strings.copy;
    const copiedMessage = copiedMessageProp ?? strings.copied;
    const errorMessage = errorMessageProp ?? strings.copyFailed;
    const [copied, setCopied] = React.useState(false);
    React.useEffect(() => {
        if (!copied)
            return;
        const timeout = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(timeout);
    }, [copied]);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
        }
        catch {
            if (notify)
                toast.error(errorMessage);
            return;
        }
        setCopied(true);
        onCopy?.(value);
        if (notify)
            toast.success(copiedMessage);
    };
    return (_jsxs("button", { type: "button", "data-slot": "copy-value", "data-copied": copied || undefined, title: label, className: cn("group/copy-value inline-flex max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-sm text-left align-bottom text-foreground/80 outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5", className), onClick: (event) => {
            onClick?.(event);
            if (!event.defaultPrevented)
                void copy();
        }, ...props, children: [icon, _jsx("span", { "data-slot": "copy-value-text", className: "truncate", children: children ?? value }), hint ? (_jsx("span", { "data-slot": "copy-value-hint", "aria-hidden": "true", className: "flex shrink-0 text-muted-foreground transition-colors group-hover/copy-value:text-foreground [&_svg:not([class*='size-'])]:size-3", children: copied ? _jsx(Check, {}) : _jsx(Copy, {}) })) : null, _jsxs("span", { className: "sr-only", children: [", ", label] }), notify ? null : (_jsx("span", { "aria-live": "polite", className: "sr-only", children: copied ? copiedMessage : "" }))] }));
}
export { CopyValue };
