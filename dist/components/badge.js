import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import { cn } from "../lib/utils.js";
const badgeVariants = cva("group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden rounded-4xl border border-transparent text-xs font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow] motion-reduce:transition-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
            secondary: "bg-secondary text-muted-foreground [a]:hover:bg-secondary/80",
            destructive: "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
            outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
            ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
            link: "text-primary underline-offset-4 hover:underline",
            // Status tones: a tint of the tone with its text colour, the way `destructive` is.
            success: "bg-success/12 text-success-foreground [a]:hover:bg-success/20",
            warning: "bg-warning/15 text-warning-foreground [a]:hover:bg-warning/25",
            info: "bg-info/12 text-info-foreground [a]:hover:bg-info/20",
            // Merged (purple), as for a merged pull request.
            merged: "bg-merged/12 text-merged-foreground [a]:hover:bg-merged/20",
            // Warm (orange), for something kept ready, such as a warm sandbox.
            warm: "bg-warm/12 text-warm-foreground [a]:hover:bg-warm/20",
        },
        size: {
            // 20px, as before.
            default: "h-5 gap-1 px-2 py-0.5 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:size-3!",
            // 24px, for status pills next to `xs` buttons and in headers.
            lg: "h-6 gap-1.5 px-2.5 py-0.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&>svg]:size-3.5!",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
    },
});
/** The dot before a status badge's label, in the badge's text colour. */
function BadgeDot({ className, pulse = false, ...props }) {
    return (_jsx("span", { "data-slot": "badge-dot", "aria-hidden": "true", className: cn("size-1.5 shrink-0 rounded-full bg-current", pulse && "animate-pulse motion-reduce:animate-none", className), ...props }));
}
function Badge({ className, variant = "default", size = "default", dot = false, render, children, ...props }) {
    return useRender({
        defaultTagName: "span",
        props: mergeProps({
            className: cn(badgeVariants({ variant, size }), dot && "gap-1.5", className),
            children: dot ? (_jsxs(_Fragment, { children: [_jsx(BadgeDot, { pulse: dot === "pulse" }), children] })) : (children),
        }, props),
        render,
        state: {
            slot: "badge",
            variant,
            size,
        },
    });
}
export { Badge, BadgeDot, badgeVariants };
