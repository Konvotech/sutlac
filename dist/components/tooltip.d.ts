import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { type VariantProps } from "class-variance-authority";
declare const tooltipContentVariants: (props?: ({
    variant?: "default" | "card" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function TooltipProvider({ delay, ...props }: TooltipPrimitive.Provider.Props): import("react").JSX.Element;
declare function Tooltip({ ...props }: TooltipPrimitive.Root.Props): import("react").JSX.Element;
declare function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props): import("react").JSX.Element;
declare function TooltipContent({ className, variant, side, sideOffset, align, alignOffset, children, ...props }: TooltipPrimitive.Popup.Props & Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & VariantProps<typeof tooltipContentVariants>): import("react").JSX.Element;
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, tooltipContentVariants };
