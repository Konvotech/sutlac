import { FormError, TextAreaField, TextField } from "@konvotech/sutlac/components/form-field";

export function FormFieldDemo() {
  return (
    <form className="grid max-w-sm gap-4" onSubmit={(event) => event.preventDefault()}>
      <TextField
        id="form-field-email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        hint="We only use it to sign you in."
      />
      <TextAreaField
        id="form-field-bio"
        label="About you"
        placeholder="A sentence or two"
        hint="Shown on your profile."
      />
      <FormError message="That email is already in use." />
    </form>
  );
}
