import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
declare const badgeVariants: (props?: ({
    variant?: "link" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "warning" | "success" | "info" | "merged" | "warm" | null | undefined;
    size?: "default" | "lg" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** The dot before a status badge's label, in the badge's text colour. */
declare function BadgeDot({ className, pulse, ...props }: React.ComponentProps<"span"> & {
    /** Pulses, for something in progress. Still under reduced motion. */
    pulse?: boolean;
}): React.JSX.Element;
declare function Badge({ className, variant, size, dot, render, children, ...props }: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & {
    /**
     * A dot before the label, for a status (`"pulse"` animates it while something runs). The dot
     * is decoration: the label carries the meaning.
     */
    dot?: boolean | "pulse";
}): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
export { Badge, BadgeDot, badgeVariants };
