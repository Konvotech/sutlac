import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import { cn } from "../lib/utils.js";
const badgeVariants = cva("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow] motion-reduce:transition-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!", {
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
        },
    },
    defaultVariants: {
        variant: "default",
    },
});
/** The dot before a status badge's label, in the badge's text colour. */
function BadgeDot({ className, pulse = false, ...props }) {
    return (_jsx("span", { "data-slot": "badge-dot", "aria-hidden": "true", className: cn("size-1.5 shrink-0 rounded-full bg-current", pulse && "animate-pulse motion-reduce:animate-none", className), ...props }));
}
function Badge({ className, variant = "default", dot = false, render, children, ...props }) {
    return useRender({
        defaultTagName: "span",
        props: mergeProps({
            className: cn(badgeVariants({ variant }), dot && "gap-1.5", className),
            children: dot ? (_jsxs(_Fragment, { children: [_jsx(BadgeDot, { pulse: dot === "pulse" }), children] })) : (children),
        }, props),
        render,
        state: {
            slot: "badge",
            variant,
        },
    });
}
export { Badge, BadgeDot, badgeVariants };
