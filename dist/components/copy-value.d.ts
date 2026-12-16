import * as React from "react";
/**
 * A value that copies itself when clicked: a branch name, an id, a command. It reads as the
 * text it sits in (give it `font-mono` or a colour with `className`), shows a copy glyph, and
 * confirms with a toast and a check mark.
 */
declare function CopyValue({ value, children, label: labelProp, copiedMessage: copiedMessageProp, errorMessage: errorMessageProp, icon, hint, notify, onCopy, onClick, className, ...props }: Omit<React.ComponentProps<"button">, "value" | "onCopy"> & {
    /** What goes on the clipboard, and what is shown unless there are children. */
    value: string;
    /** What the button does, e.g. "Copy branch name": its tooltip and accessible name. */
    label?: string;
    /** The toast once the value is on the clipboard, e.g. "Branch name copied". */
    copiedMessage?: React.ReactNode;
    /** The toast when the browser refuses the clipboard. */
    errorMessage?: React.ReactNode;
    /** Shown before the value. */
    icon?: React.ReactNode;
    /** The copy glyph after the value. Without it only the tooltip says that a click copies. */
    hint?: boolean;
    /** `false` skips the toasts; the check mark and `onCopy` still report the result. */
    notify?: boolean;
    /** Called with the value once it is on the clipboard. */
    onCopy?: (value: string) => void;
}): React.JSX.Element;
export { CopyValue };
