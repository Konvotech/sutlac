"use client";

import * as React from "react";

import { useStrings } from "../lib/strings.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type DialogBackdropMode,
} from "./dialog.js";
import { Button } from "./button.js";
import { Input } from "./input.js";
import { Label } from "./label.js";

type PromptDialogProps = {
  /**
   * The element that opens the dialog, usually a `Button`. It is rendered in place of the
   * trigger (Base UI's `render` prop), so it must be a single element that forwards its ref and
   * props. Leave it out to open the dialog with `open`/`onOpenChange`.
   */
  trigger?: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The field's label, e.g. "Name". */
  label: React.ReactNode;
  /** `true` keeps the label for screen readers only, for a dialog whose title says it all. */
  hideLabel?: boolean;
  placeholder?: string;
  /** The text the field holds each time the dialog opens, e.g. the current name. */
  initialValue?: string;
  /** The submit button. Default: the `save` string ("Save"). */
  submitLabel?: React.ReactNode;
  /** The cancel button. Default: the `cancel` string ("Cancel"). */
  cancelLabel?: React.ReactNode;
  /**
   * Called with the text (trimmed, unless `trim={false}`) on submit. May be async: the field and
   * the submit button wait (read-only, disabled) until it settles, then the dialog closes. To keep it open
   * after a failure, so the member can try again, throw (or reject), or return (or resolve to)
   * `false`; report the error from `onSubmit` (a toast, for example).
   */
  onSubmit: (value: string) => unknown;
  /** `false` allows submitting an empty field. Default `true`. */
  required?: boolean;
  /** `false` passes the text as typed. Default `true`. */
  trim?: boolean;
  /** Other props of the `<input>`: `type`, `maxLength`, `autoComplete`, `inputMode`, … */
  inputProps?: Omit<
    React.ComponentProps<"input">,
    "value" | "defaultValue" | "onChange" | "readOnly" | "id" | "placeholder"
  >;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Classes for the dialog's popup. */
  className?: string;
  /**
   * `"always"` draws a backdrop over the dialog or sheet it is opened from, which Base UI leaves
   * out for a nested dialog. Default `"auto"`.
   */
  backdrop?: DialogBackdropMode;
};

/**
 * Asks for one line of text, to create or rename something: a title, a labelled field, and
 * Cancel and Save. Opens from `trigger`, or from the caller with `open` and `onOpenChange`.
 */
function PromptDialog({
  trigger,
  title,
  description,
  label,
  hideLabel = false,
  placeholder,
  initialValue = "",
  submitLabel,
  cancelLabel,
  onSubmit,
  required = true,
  trim = true,
  inputProps,
  backdrop,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className,
}: PromptDialogProps) {
  const strings = useStrings();
  const id = React.useId();
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const [value, setValue] = React.useState(initialValue);
  // Start from initialValue each time the dialog opens.
  const [wasOpen, setWasOpen] = React.useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setValue(initialValue);
  }
  const [pending, setPending] = React.useState(false);
  // Enter that ends an IME composition (Japanese, Chinese, …) picks the text; it does not submit.
  const composing = React.useRef(false);
  const submitted = trim ? value.trim() : value;
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (composing.current || pending || (required && !submitted)) return;
    setPending(true);
    let result: unknown;
    try {
      result = await onSubmit(submitted);
    } catch {
      // Stay open so the member can retry or cancel; onSubmit reports its own errors.
      return;
    } finally {
      setPending(false);
    }
    if (result === false) return;
    setOpen(false);
  };
  return (
    <Dialog open={open} onOpenChange={(next) => setOpen(next)}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        data-slot="prompt-dialog"
        className={className}
        {...(backdrop ? { backdrop } : {})}
      >
        <form
          className="grid gap-6"
          noValidate
          onSubmit={(event) => {
            event.stopPropagation();
            void submit(event);
          }}
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description ? <DialogDescription>{description}</DialogDescription> : null}
          </DialogHeader>
          <div className="grid gap-2">
            <Label htmlFor={id} className={hideLabel ? "sr-only" : undefined}>
              {label}
            </Label>
            <Input
              data-slot="prompt-dialog-input"
              autoComplete="off"
              {...inputProps}
              id={id}
              placeholder={placeholder}
              value={value}
              // Read-only rather than disabled, so the field keeps the focus while it saves.
              readOnly={pending}
              onChange={(event) => setValue(event.target.value)}
              onCompositionStart={(event) => {
                composing.current = true;
                inputProps?.onCompositionStart?.(event);
              }}
              onCompositionEnd={(event) => {
                composing.current = false;
                inputProps?.onCompositionEnd?.(event);
              }}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              {cancelLabel ?? strings.cancel}
            </Button>
            <Button
              type="submit"
              data-slot="prompt-dialog-submit"
              disabled={pending || (required && !submitted)}
              aria-busy={pending || undefined}
            >
              {submitLabel ?? strings.save}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { PromptDialog, type PromptDialogProps };
