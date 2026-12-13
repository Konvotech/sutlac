"use client";

import * as React from "react";

import { useIsMobile } from "../hooks/use-mobile.js";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer.js";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover.js";

type ResponsivePickerProps = {
  /**
   * The element that opens the picker (a button, a pill). It gets the picker's ARIA wiring, and
   * the focus returns to it when the picker closes.
   */
  trigger: React.ReactElement;
  /** The picker's name: the popover's heading and the drawer's title. */
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Controlled when given, for a picker that closes itself once something is picked. */
  open?: boolean | undefined;
  defaultOpen?: boolean;
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** `auto` (default): a drawer on phones, a popover elsewhere. Or one of them everywhere. */
  layout?: "auto" | "popover" | "drawer";
  /** Which side of the trigger the popover opens on. Default `bottom`. */
  side?: React.ComponentProps<typeof PopoverContent>["side"];
  /** Which edge of the trigger the popover lines up with. Default `start`. */
  align?: React.ComponentProps<typeof PopoverContent>["align"];
  /**
   * The button that ends the drawer. Default "Done"; `false` leaves it out, where the content
   * has buttons of its own or closes the picker on a choice.
   */
  doneLabel?: React.ReactNode | false;
  /** Classes for the popover (its width, for one). */
  className?: string;
  /** Classes for the drawer's scrolling body. */
  drawerClassName?: string;
  children: React.ReactNode;
};

/**
 * A picker behind a button: a `Popover` next to the trigger, and on phones a bottom `Drawer`
 * with a title, a scrolling body and a Done button. The content is the same in both.
 */
function ResponsivePicker({
  trigger,
  title,
  description,
  open,
  defaultOpen = false,
  onOpenChange,
  layout = "auto",
  side = "bottom",
  align = "start",
  doneLabel: doneLabelProp,
  className,
  drawerClassName,
  children,
}: ResponsivePickerProps) {
  const strings = useStrings();
  const doneLabel = doneLabelProp ?? strings.done;
  const isMobile = useIsMobile();
  const [inner, setInner] = React.useState(defaultOpen);
  const shown = open ?? inner;
  const change = (next: boolean) => {
    setInner(next);
    onOpenChange?.(next);
  };
  const asDrawer = layout === "drawer" || (layout === "auto" && isMobile);

  if (asDrawer) {
    return (
      <Drawer open={shown} onOpenChange={change} showSwipeHandle>
        <DrawerTrigger render={trigger} />
        <DrawerContent data-responsive-picker="drawer">
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            {description != null ? (
              <DrawerDescription className="text-xs">{description}</DrawerDescription>
            ) : null}
          </DrawerHeader>
          <DrawerBody className={drawerClassName}>{children}</DrawerBody>
          {doneLabel !== false ? (
            <DrawerFooter>
              <DrawerClose render={<Button />}>{doneLabel}</DrawerClose>
            </DrawerFooter>
          ) : null}
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <Popover open={shown} onOpenChange={change}>
      <PopoverTrigger render={trigger} />
      <PopoverContent
        data-responsive-picker="popover"
        side={side}
        align={align}
        className={cn("w-80 max-w-(--available-width) gap-3 p-3", className)}
      >
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          {description != null ? (
            <PopoverDescription className="text-xs">{description}</PopoverDescription>
          ) : null}
        </PopoverHeader>
        {children}
      </PopoverContent>
    </Popover>
  );
}

export { ResponsivePicker, type ResponsivePickerProps };
