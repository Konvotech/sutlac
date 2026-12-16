import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
import { Separator } from "./separator.js";
declare const buttonGroupVariants: (props?: ({
    orientation?: "horizontal" | "vertical" | null | undefined;
    shape?: "default" | "pill" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function ButtonGroup({ className, orientation, shape, ...props }: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>): import("react").JSX.Element;
declare const buttonGroupTextVariants: (props?: ({
    variant?: "default" | "ghost" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function ButtonGroupText({ className, variant, render, ...props }: useRender.ComponentProps<"div"> & VariantProps<typeof buttonGroupTextVariants>): import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>>;
declare const buttonGroupSeparatorVariants: (props?: ({
    variant?: "default" | "primary" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function ButtonGroupSeparator({ className, orientation, variant, ...props }: React.ComponentProps<typeof Separator> & VariantProps<typeof buttonGroupSeparatorVariants>): import("react").JSX.Element;
export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
