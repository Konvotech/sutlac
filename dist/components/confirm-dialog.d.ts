import { type ComponentProps, type ReactElement, type ReactNode } from "react";
import type { Button } from "./button.js";
import type { DialogBackdropMode } from "./dialog.js";
type ConfirmDialogProps = {
    /**
     * The element that opens the dialog, usually a `Button`. It is rendered in place of the
     * trigger (Base UI's `render` prop), so it must be a single element that forwards its ref and
     * props, and a native `<button>`. Leave it out to open the dialog with `open`/`onOpenChange`.
     */
    trigger?: ReactElement;
    title: ReactNode;
    description?: ReactNode;
    confirmLabel?: ReactNode;
    cancelLabel?: ReactNode;
    /** Variant of the confirm button. */
    variant?: ComponentProps<typeof Button>["variant"];
    /**
     * Runs when the member confirms. May be async: the confirm button stays disabled until it
     * settles, then the dialog closes. To keep the dialog open after a failure, so the member can
     * try again, return (or resolve to) `false`; throwing or rejecting does the same. Report the
     * error from `onConfirm` (a toast, for example). Any other result closes the dialog.
     */
    onConfirm: () => unknown;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /**
     * `"always"` draws a backdrop over the dialog or sheet it is opened from, which Base UI leaves
     * out for a nested dialog. Default `"auto"`.
     */
    backdrop?: DialogBackdropMode;
};
/**
 * Asks before a destructive action, in an alert dialog. Without a `trigger`, the caller opens it
 * with `open` and `onOpenChange`.
 */
declare function ConfirmDialog({ trigger, title, description, confirmLabel, cancelLabel, variant, onConfirm, open: controlledOpen, onOpenChange, backdrop, }: ConfirmDialogProps): import("react").JSX.Element;
export { ConfirmDialog, type ConfirmDialogProps };
