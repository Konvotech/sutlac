import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
declare const markerVariants: (props?: ({
    variant?: "separator" | "default" | "card" | "border" | null | undefined;
    size?: "default" | "conversation" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function Marker({ className, variant, size, render, ...props }: useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
declare function MarkerIcon({ className, label, ...props }: React.ComponentProps<"span"> & {
    /**
     * What the icon says, when it says something the text beside it does not (a state such as
     * "Open issue"). The icon is then an image with this name; without it (and without an
     * `aria-label`) the icon is decoration and hidden from screen readers.
     */
    label?: string;
}): React.JSX.Element;
declare function MarkerContent({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { Marker, MarkerIcon, MarkerContent, markerVariants };
