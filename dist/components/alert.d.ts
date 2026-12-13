import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
declare const alertVariants: (props?: ({
    variant?: "default" | "destructive" | "warning" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function Alert({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>): React.JSX.Element;
declare function AlertTitle({ className, render, ...props }: useRender.ComponentProps<"div">): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
declare function AlertDescription({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AlertAction({ className, placement, ...props }: React.ComponentProps<"div"> & {
    /**
     * `corner` (default): in the alert's top right corner, beside the text. `below`: in the flow,
     * under the description and aligned with the text, for buttons that need the width.
     */
    placement?: "corner" | "below";
}): React.JSX.Element;
export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants };
