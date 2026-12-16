"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cva } from "class-variance-authority";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import { Check01 as Check, CopyLeft as Copy } from "@konvotech/sutlac-icons";
const codeBlockVariants = cva("group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg text-sm has-[>[data-slot=code-block-content]:focus-visible]:ring-3 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring/50 data-[size=sm]:text-xs", {
    variants: {
        variant: {
            default: "border border-input text-foreground has-[>[data-slot=code-block-content]:focus-visible]:border-ring dark:bg-input/30",
            destructive: "border border-destructive/30 text-destructive dark:border-destructive/40",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});
function CodeBlock({ className, variant = "default", size = "default", ...props }) {
    return (_jsx("div", { "data-slot": "code-block", "data-variant": variant, "data-size": size, className: cn(codeBlockVariants({ variant }), className), ...props }));
}
function CodeBlockHeader({ className, ...props }) {
    return (_jsx("div", { "data-slot": "code-block-header", className: cn("flex min-w-0 shrink-0 items-center gap-2 px-4 pt-4 text-muted-foreground group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pt-3 group-data-[variant=destructive]/code-block:text-destructive *:has-[>[data-slot=code-block-title]]:min-w-0", className), ...props }));
}
function CodeBlockTitle({ className, ...props }) {
    return (_jsx("div", { "data-slot": "code-block-title", className: cn("min-w-0 truncate font-sans text-sm font-medium text-foreground group-data-[size=sm]/code-block:text-xs group-data-[variant=destructive]/code-block:text-destructive [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-4 group-data-[size=sm]/code-block:[&_svg:not([class*='size-'])]:size-3.5 *:[svg]:me-1.5", className), ...props }));
}
function CodeBlockActions({ className, ...props }) {
    return (_jsx("div", { "data-slot": "code-block-actions", className: cn("-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-3 [[data-slot=code-block]>&]:top-3 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-2 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-background [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-foreground/10", className), ...props }));
}
function CodeBlockCopyButton({ value, variant = "ghost", size = "icon-xs", className, onClick, ...props }) {
    const strings = useStrings();
    const [copied, setCopied] = React.useState(false);
    React.useEffect(() => {
        if (!copied) {
            return;
        }
        const timeout = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(timeout);
    }, [copied]);
    return (_jsxs(_Fragment, { children: [_jsx(Button, { "data-slot": "code-block-copy-button", "data-copied": copied || undefined, variant: variant, size: size, "aria-label": copied ? strings.copied : strings.copy, className: cn(className), onClick: (event) => {
                    onClick?.(event);
                    navigator.clipboard
                        .writeText(value)
                        .then(() => setCopied(true))
                        .catch(() => { });
                }, ...props, children: copied ? _jsx(Check, {}) : _jsx(Copy, {}) }), _jsx("span", { "aria-live": "polite", className: "sr-only", children: copied ? strings.copied : "" })] }));
}
/** Code longer than this stays plain by default: colouring it would hold the page up. */
const HIGHLIGHT_MAX_LENGTH = 40_000;
/** `code` coloured by `highlight`, one node per line; `null` until that is ready, or when it is not wanted. */
function useHighlightedLines(code, language, highlight, maxLength) {
    const [done, setDone] = React.useState(null);
    // The latest function, without re-running the effect for one that is created on every render.
    const highlightRef = React.useRef(highlight);
    React.useEffect(() => {
        highlightRef.current = highlight;
    });
    const enabled = highlight !== undefined;
    React.useEffect(() => {
        const run = highlightRef.current;
        if (!enabled || !run || !code || !language || code.length > maxLength)
            return;
        let stale = false;
        // Without colours the code is still all there, so a highlighter that fails is ignored.
        Promise.resolve()
            .then(() => run(code, language))
            .then((lines) => {
            if (!stale && lines)
                setDone({ code, language, lines });
        })
            .catch(() => { });
        return () => {
            stale = true;
        };
    }, [enabled, code, language, maxLength]);
    return enabled && done && done.code === code && done.language === language ? done.lines : null;
}
function CodeBlockContent({ className, children, style, wrap = false, lineNumbers = false, startLine = 1, language, highlight, highlightMaxLength = HIGHLIGHT_MAX_LENGTH, ...props }) {
    // A trailing newline would render as an extra empty line.
    const text = typeof children === "string" ? children.replace(/\n$/, "") : null;
    const highlighted = useHighlightedLines(text, language, highlight, highlightMaxLength);
    return (_jsx("pre", { "data-slot": "code-block-content", "data-wrap": wrap || undefined, "data-numbered": lineNumbers || undefined, "data-language": language, "data-highlighted": highlighted ? "" : undefined, dir: "ltr", tabIndex: 0, style: { counterReset: `line ${startLine - 1}`, ...style }, className: cn("min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-4 py-4 text-start font-mono leading-relaxed outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:py-3 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap", className), ...props, children: _jsx("code", { "data-slot": "code-block-code", className: "grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0", children: highlighted
                ? highlighted.map((line, index) => _jsx(CodeBlockLine, { children: line }, index))
                : lineNumbers && text !== null
                    ? text
                        .split("\n")
                        .map((line, index) => _jsx(CodeBlockLine, { children: line }, index))
                    : children }) }));
}
const codeBlockLineVariants = cva("relative -mx-4 block min-h-lh px-4 group-data-[size=sm]/code-block:-mx-3 group-data-[size=sm]/code-block:px-3 before:min-w-6 before:text-end before:text-muted-foreground after:absolute after:start-1 after:top-0 after:text-muted-foreground after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']", {
    variants: {
        variant: {
            default: "",
            added: "bg-muted after:content-['+']",
            removed: "bg-destructive/10 after:text-destructive after:content-['−']",
            highlighted: "bg-muted",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});
function CodeBlockLine({ className, variant = "default", children, ...props }) {
    // An empty line holds a newline so copying a selection keeps blank lines.
    const empty = children === undefined ||
        children === null ||
        children === "" ||
        (Array.isArray(children) && children.length === 0);
    return (_jsx("span", { "data-slot": "code-block-line", "data-variant": variant, className: cn(codeBlockLineVariants({ variant }), className), ...props, children: _jsx("span", { "data-slot": "code-block-line-content", className: "min-w-0", children: empty ? "\n" : children }) }));
}
function CodeBlockFooter({ className, ...props }) {
    return (_jsx("div", { "data-slot": "code-block-footer", className: cn("flex min-w-0 shrink-0 items-center gap-2 px-4 pb-4 text-muted-foreground group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pb-3", className), ...props }));
}
export { CodeBlock, CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockCopyButton, CodeBlockContent, CodeBlockLine, CodeBlockFooter, };
