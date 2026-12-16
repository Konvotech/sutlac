import * as React from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import type { DialogBackdropMode } from "./dialog.js";
declare function Sheet({ ...props }: SheetPrimitive.Root.Props): React.JSX.Element;
declare function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props): React.JSX.Element;
declare function SheetClose({ ...props }: SheetPrimitive.Close.Props): React.JSX.Element;
/** Widths of a left or right sheet from the `sm` breakpoint up (below it: 3/4 of the screen). */
declare const SHEET_SIZES: {
    readonly sm: "";
    readonly md: "data-[side=left]:sm:max-w-md data-[side=right]:sm:max-w-md";
    readonly lg: "data-[side=left]:sm:max-w-2xl data-[side=right]:sm:max-w-2xl";
    readonly xl: "data-[side=left]:sm:max-w-4xl data-[side=right]:sm:max-w-4xl";
    readonly full: "data-[side=left]:w-full data-[side=left]:sm:max-w-full data-[side=right]:w-full data-[side=right]:sm:max-w-full";
};
/**
 * The sheet's close button (a ghost icon button with an X), to place in your own header when
 * `SheetContent` has `showCloseButton={false}`.
 */
declare function SheetCloseButton({ className, label, children, ...props }: SheetPrimitive.Close.Props & {
    /** The button's accessible name. Default: the `close` string ("Close"). */
    label?: string;
}): React.JSX.Element;
declare function SheetContent({ className, children, side, size, showCloseButton, closeLabel, backdrop, ...props }: SheetPrimitive.Popup.Props & {
    /** The close button's accessible name. Default: the `close` string ("Close"). */
    closeLabel?: string;
    side?: "top" | "right" | "bottom" | "left";
    /**
     * How wide a left or right sheet is on screens from `sm` up: `sm` 24rem (default), `md` 28rem,
     * `lg` 42rem, `xl` 56rem, `full` the whole screen (on phones too).
     */
    size?: keyof typeof SHEET_SIZES;
    showCloseButton?: boolean;
    /**
     * Whether to dim what is behind it with a backdrop when it opens inside another dialog or sheet.
     * `"auto"` (default) draws one only for the outermost dialog, as Base UI does; `"always"` draws
     * its own over the parent too.
     */
    backdrop?: DialogBackdropMode;
}): React.JSX.Element;
declare function SheetHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props): React.JSX.Element;
declare function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props): React.JSX.Element;
export { Sheet, SheetTrigger, SheetClose, SheetCloseButton, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, };
