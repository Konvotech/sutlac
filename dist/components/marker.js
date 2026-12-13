import { jsx as _jsx } from "react/jsx-runtime";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import { cn } from "../lib/utils.js";
const markerVariants = cva("group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground", {
    variants: {
        variant: {
            default: "",
            separator: "before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-border",
            border: "border-b border-border pb-2",
            // A card of its own in the conversation: a linked issue, a notice. As a link or a button
            // (`render`) it gets a hover fill and a focus ring, and no underline.
            card: "w-fit max-w-full rounded-lg border bg-card px-3 py-2 shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [a]:no-underline [a,button]:cursor-pointer [a,button]:transition-colors [a,button]:hover:bg-muted/60",
        },
        size: {
            default: "text-xs",
            conversation: "text-sm",
        },
    },
    defaultVariants: {
        size: "default",
    },
});
function Marker({ className, variant = "default", size = "default", render, ...props }) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps({
            className: cn(markerVariants({ variant, size, className })),
        }, props),
        render,
        state: {
            slot: "marker",
            variant,
            size,
        },
    });
}
function MarkerIcon({ className, label, ...props }) {
    const name = label ?? props["aria-label"];
    return (_jsx("span", { "data-slot": "marker-icon", ...(name ? { role: "img", "aria-label": name } : { "aria-hidden": true }), className: cn("size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props }));
}
function MarkerContent({ className, ...props }) {
    return (_jsx("span", { "data-slot": "marker-content", className: cn("min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className), ...props }));
}
export { Marker, MarkerIcon, MarkerContent, markerVariants };
