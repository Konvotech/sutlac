import { Field, FieldLabel } from "@konvotech/sutlac/components/field";
import { RadioGroup, RadioGroupItem } from "@konvotech/sutlac/components/radio-group";

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable" className="w-fit">
      {[
        { value: "default", label: "Default" },
        { value: "comfortable", label: "Comfortable" },
        { value: "compact", label: "Compact" },
      ].map((option) => (
        <Field key={option.value} orientation="horizontal">
          <RadioGroupItem value={option.value} id={`radio-${option.value}`} />
          <FieldLabel htmlFor={`radio-${option.value}`} className="font-normal">
            {option.label}
          </FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  );
}
