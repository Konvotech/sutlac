"use client";

import * as React from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";

import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import type { DialogBackdropMode } from "./dialog.js";
import { X01 as X } from "@konvotech/sutlac-icons";

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 motion-reduce:transition-none data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs",
        className,
      )}
      {...props}
    />
  );
}

/** Widths of a left or right sheet from the `sm` breakpoint up (below it: 3/4 of the screen). */
const SHEET_SIZES = {
  sm: "",
  md: "data-[side=left]:sm:max-w-md data-[side=right]:sm:max-w-md",
  lg: "data-[side=left]:sm:max-w-2xl data-[side=right]:sm:max-w-2xl",
  xl: "data-[side=left]:sm:max-w-4xl data-[side=right]:sm:max-w-4xl",
  full: "data-[side=left]:w-full data-[side=left]:sm:max-w-full data-[side=right]:w-full data-[side=right]:sm:max-w-full",
} as const;

/**
 * The sheet's close button (a ghost icon button with an X), to place in your own header when
 * `SheetContent` has `showCloseButton={false}`.
 */
function SheetCloseButton({
  className,
  label,
  children,
  ...props
}: SheetPrimitive.Close.Props & {
  /** The button's accessible name. Default: the `close` string ("Close"). */
  label?: string;
}) {
  const strings = useStrings();
  return (
    <SheetPrimitive.Close
      data-slot="sheet-close"
      render={<Button variant="ghost" size="icon-sm" />}
      className={className}
      {...props}
    >
      {children ?? <X aria-hidden="true" />}
      <span className="sr-only">{label ?? strings.close}</span>
    </SheetPrimitive.Close>
  );
}

function SheetContent({
  className,
  children,
  side = "right",
  size = "sm",
  showCloseButton = true,
  closeLabel,
  backdrop = "auto",
  ...props
}: SheetPrimitive.Popup.Props & {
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
}) {
  return (
    <SheetPortal>
      <SheetOverlay forceRender={backdrop === "always"} />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        data-size={size}
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out motion-reduce:transition-none data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          SHEET_SIZES[size],
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetCloseButton className="absolute top-4 right-4" label={closeLabel} />
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  );
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("font-heading font-medium text-foreground", className)}
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetCloseButton,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
