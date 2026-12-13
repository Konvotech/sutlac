import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "./field.js";
import { Input } from "./input.js";
import { Textarea } from "./textarea.js";
// `Field` and its parts give the structure; the overrides keep the compact look of a label, a
// control and a small hint 8px apart.
function FormFieldFrame({ id, label, hint, hintId, children, }) {
    return (_jsxs(Field, { className: "gap-2", children: [_jsx(FieldLabel, { htmlFor: id, className: "leading-none", children: label }), children, hint ? (_jsx(FieldDescription, { id: hintId, className: "text-xs", children: hint })) : null] }));
}
function useFieldIds(id, hint, describedBy) {
    const generated = useId();
    const controlId = id ?? generated;
    const hintId = `${controlId}-hint`;
    const ariaDescribedBy = [describedBy, hint ? hintId : undefined].filter(Boolean).join(" ") || undefined;
    return { controlId, hintId, ariaDescribedBy };
}
/** A labelled single-line input, with optional help text. Other props go to the `Input`. */
function TextField({ label, hint, id, "aria-describedby": describedBy, ...props }) {
    const { controlId, hintId, ariaDescribedBy } = useFieldIds(id, hint, describedBy);
    return (_jsx(FormFieldFrame, { id: controlId, label: label, hint: hint, hintId: hintId, children: _jsx(Input, { id: controlId, "aria-describedby": ariaDescribedBy, ...props }) }));
}
/** A labelled multi-line input, with optional help text. Other props go to the `Textarea`. */
function TextAreaField({ label, hint, id, "aria-describedby": describedBy, ...props }) {
    const { controlId, hintId, ariaDescribedBy } = useFieldIds(id, hint, describedBy);
    return (_jsx(FormFieldFrame, { id: controlId, label: label, hint: hint, hintId: hintId, children: _jsx(Textarea, { id: controlId, "aria-describedby": ariaDescribedBy, ...props }) }));
}
/** A form-level error message, announced when it appears. Renders nothing without a message. */
function FormError({ message, className, }) {
    if (!message)
        return null;
    return (_jsx(FieldError, { "data-slot": "form-error", className: className, children: message }));
}
export { FormError, TextAreaField, TextField };
