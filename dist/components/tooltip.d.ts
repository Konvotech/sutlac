import * as React from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { type VariantProps } from "class-variance-authority";
declare const tooltipContentVariants: (props?: ({
    variant?: "default" | "card" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type TooltipTapMode = boolean | "auto";
declare function TooltipProvider({ delay, openOnTap, ...props }: TooltipPrimitive.Provider.Props & {
    /** The default `openOnTap` of the tooltips inside; see `Tooltip`. */
    openOnTap?: TooltipTapMode;
}): React.JSX.Element;
declare function Tooltip({ open: openProp, defaultOpen, onOpenChange, openOnTap: openOnTapProp, ...props }: TooltipPrimitive.Root.Props & {
    /**
     * Touch screens have no hover, so a tooltip never shows there by itself. `"auto"` (default)
     * opens it on a tap when the tap does nothing else: the trigger is a disabled button
     * (`aria-disabled`, see `Button focusableWhenDisabled`), a wrapper around one, or plain content
     * such as an info icon, and it is not inside a link, a button or another element with an
     * interactive role. `true` also opens it on triggers that act on a tap; `false` never. Another
     * tap, on the trigger or anywhere else, closes it.
     *
     * A trigger inside an element that only has a click handler (a clickable table row or card
     * without a role) can't be told apart from plain content: pass `openOnTap={false}` there, or
     * the tap opens the tooltip and runs the row's handler too.
     */
    openOnTap?: TooltipTapMode;
}): React.JSX.Element;
declare function TooltipTrigger({ ref, ...props }: TooltipPrimitive.Trigger.Props): React.JSX.Element;
declare function TooltipContent({ className, variant, side, sideOffset, align, alignOffset, children, ...props }: TooltipPrimitive.Popup.Props & Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & VariantProps<typeof tooltipContentVariants>): React.JSX.Element;
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, tooltipContentVariants };
