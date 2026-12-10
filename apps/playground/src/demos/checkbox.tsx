import { Checkbox } from "@konvotech/sutlac/components/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@konvotech/sutlac/components/field";

export function CheckboxDemo() {
  return (
    <FieldGroup className="max-w-sm">
      <Field orientation="horizontal">
        <Checkbox id="checkbox-terms" defaultChecked />
        <FieldLabel htmlFor="checkbox-terms">Accept terms and conditions</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-updates" />
        <FieldContent>
          <FieldLabel htmlFor="checkbox-updates">Product updates</FieldLabel>
          <FieldDescription>Get an email when a new version ships.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="checkbox-disabled" disabled />
        <FieldLabel htmlFor="checkbox-disabled">Disabled</FieldLabel>
      </Field>
    </FieldGroup>
  );
}
