import { type ComponentProps, type ReactNode } from "react";
import { Input } from "./input.js";
import { Textarea } from "./textarea.js";
type FieldProps = {
    label: ReactNode;
    /** Help text under the control, linked to it with `aria-describedby`. */
    hint?: ReactNode;
    /** The control's id, which the label points at. Generated when left out. */
    id?: string;
};
/** A labelled single-line input, with optional help text. Other props go to the `Input`. */
declare function TextField({ label, hint, id, "aria-describedby": describedBy, ...props }: FieldProps & ComponentProps<typeof Input>): import("react").JSX.Element;
/** A labelled multi-line input, with optional help text. Other props go to the `Textarea`. */
declare function TextAreaField({ label, hint, id, "aria-describedby": describedBy, ...props }: FieldProps & ComponentProps<typeof Textarea>): import("react").JSX.Element;
/** A form-level error message, announced when it appears. Renders nothing without a message. */
declare function FormError({ message, className, }: {
    message: string | null | undefined;
    className?: string;
}): import("react").JSX.Element | null;
export { FormError, TextAreaField, TextField };
