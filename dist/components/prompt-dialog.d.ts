import * as React from "react";
import { type DialogBackdropMode } from "./dialog.js";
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
    inputProps?: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "readOnly" | "id" | "placeholder">;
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
declare function PromptDialog({ trigger, title, description, label, hideLabel, placeholder, initialValue, submitLabel, cancelLabel, onSubmit, required, trim, inputProps, backdrop, open: controlledOpen, defaultOpen, onOpenChange, className, }: PromptDialogProps): React.JSX.Element;
export { PromptDialog, type PromptDialogProps };
