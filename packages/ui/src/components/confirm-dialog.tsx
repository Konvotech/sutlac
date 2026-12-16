"use client";

import { useState, type ComponentProps, type ReactElement, type ReactNode } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog.js";
import { useStrings } from "../lib/strings.js";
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
function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel,
  variant = "destructive",
  onConfirm,
  open: controlledOpen,
  onOpenChange,
  backdrop,
}: ConfirmDialogProps) {
  const strings = useStrings();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const [pending, setPending] = useState(false);
  const confirm = async () => {
    setPending(true);
    let result: unknown;
    try {
      result = await onConfirm();
    } catch {
      // Stay open so the member can retry or cancel; onConfirm reports its own errors.
      return;
    } finally {
      setPending(false);
    }
    if (result === false) return;
    setOpen(false);
  };
  return (
    <AlertDialog open={open} onOpenChange={(next) => setOpen(next)}>
      {trigger ? <AlertDialogTrigger render={trigger} /> : null}
      <AlertDialogContent data-slot="confirm-dialog" {...(backdrop ? { backdrop } : {})}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description ? <AlertDialogDescription>{description}</AlertDialogDescription> : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelLabel ?? strings.cancel}</AlertDialogCancel>
          <AlertDialogAction
            variant={variant}
            disabled={pending}
            aria-busy={pending || undefined}
            onClick={() => void confirm()}
          >
            {confirmLabel ?? strings.confirm}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export { ConfirmDialog, type ConfirmDialogProps };
