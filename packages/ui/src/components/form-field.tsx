import { useId, type ComponentProps, type ReactNode } from "react";

import { Field, FieldDescription, FieldError, FieldLabel } from "./field.js";
import { Input } from "./input.js";
import { Textarea } from "./textarea.js";

type FieldProps = {
  label: ReactNode;
  /** Help text under the control, linked to it with `aria-describedby`. */
  hint?: ReactNode;
  /** The control's id, which the label points at. Generated when left out. */
  id?: string;
};

// `Field` and its parts give the structure; the overrides keep the compact look of a label, a
// control and a small hint 8px apart.
function FormFieldFrame({
  id,
  label,
  hint,
  hintId,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  hintId: string;
  children: ReactNode;
}) {
  return (
    <Field className="gap-2">
      <FieldLabel htmlFor={id} className="leading-none">
        {label}
      </FieldLabel>
      {children}
      {hint ? (
        <FieldDescription id={hintId} className="text-xs">
          {hint}
        </FieldDescription>
      ) : null}
    </Field>
  );
}

function useFieldIds(id: string | undefined, hint: ReactNode, describedBy: string | undefined) {
  const generated = useId();
  const controlId = id ?? generated;
  const hintId = `${controlId}-hint`;
  const ariaDescribedBy =
    [describedBy, hint ? hintId : undefined].filter(Boolean).join(" ") || undefined;
  return { controlId, hintId, ariaDescribedBy };
}

/** A labelled single-line input, with optional help text. Other props go to the `Input`. */
function TextField({
  label,
  hint,
  id,
  "aria-describedby": describedBy,
  ...props
}: FieldProps & ComponentProps<typeof Input>) {
  const { controlId, hintId, ariaDescribedBy } = useFieldIds(id, hint, describedBy);
  return (
    <FormFieldFrame id={controlId} label={label} hint={hint} hintId={hintId}>
      <Input id={controlId} aria-describedby={ariaDescribedBy} {...props} />
    </FormFieldFrame>
  );
}

/** A labelled multi-line input, with optional help text. Other props go to the `Textarea`. */
function TextAreaField({
  label,
  hint,
  id,
  "aria-describedby": describedBy,
  ...props
}: FieldProps & ComponentProps<typeof Textarea>) {
  const { controlId, hintId, ariaDescribedBy } = useFieldIds(id, hint, describedBy);
  return (
    <FormFieldFrame id={controlId} label={label} hint={hint} hintId={hintId}>
      <Textarea id={controlId} aria-describedby={ariaDescribedBy} {...props} />
    </FormFieldFrame>
  );
}

/** A form-level error message, announced when it appears. Renders nothing without a message. */
function FormError({
  message,
  className,
}: {
  message: string | null | undefined;
  className?: string;
}) {
  if (!message) return null;
  return (
    <FieldError data-slot="form-error" className={className}>
      {message}
    </FieldError>
  );
}

export { FormError, TextAreaField, TextField };
