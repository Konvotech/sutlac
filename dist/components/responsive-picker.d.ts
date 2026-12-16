import * as React from "react";
import { PopoverContent } from "./popover.js";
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
declare function ResponsivePicker({ trigger, title, description, open, defaultOpen, onOpenChange, layout, side, align, doneLabel: doneLabelProp, className, drawerClassName, children, }: ResponsivePickerProps): React.JSX.Element;
export { ResponsivePicker, type ResponsivePickerProps };
