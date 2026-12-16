import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
declare function Dialog({ ...props }: DialogPrimitive.Root.Props): React.JSX.Element;
declare function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props): React.JSX.Element;
declare function DialogPortal({ ...props }: DialogPrimitive.Portal.Props): React.JSX.Element;
declare function DialogClose({ ...props }: DialogPrimitive.Close.Props): React.JSX.Element;
declare function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props): React.JSX.Element;
/**
 * When a dialog draws its backdrop: `"auto"` only when it is not nested in another dialog or
 * sheet (Base UI's default), `"always"` also when it is.
 */
type DialogBackdropMode = "auto" | "always";
declare function DialogContent({ className, children, showCloseButton, closeLabel, instant, backdrop, ...props }: DialogPrimitive.Popup.Props & {
    showCloseButton?: boolean;
    /**
     * Whether to dim what is behind it with a backdrop when it opens inside another dialog or sheet.
     * `"auto"` (default) draws one only for the outermost dialog, as Base UI does; `"always"` draws
     * its own over the parent too.
     */
    backdrop?: DialogBackdropMode;
    /** The close button's accessible name. Default: the `close` string ("Close"). */
    closeLabel?: string;
    /** Open and close without animation, for keyboard-driven surfaces such as command palettes. */
    instant?: boolean;
}): React.JSX.Element;
declare function DialogHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DialogFooter({ className, showCloseButton, closeLabel, children, ...props }: React.ComponentProps<"div"> & {
    showCloseButton?: boolean;
    /** The close button's text. Default: the `close` string ("Close"). */
    closeLabel?: React.ReactNode;
}): React.JSX.Element;
declare function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props): React.JSX.Element;
declare function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props): React.JSX.Element;
export type { DialogBackdropMode };
export { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, };
