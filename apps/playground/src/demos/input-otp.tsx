import * as React from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Field, FieldDescription, FieldLabel } from "@konvotech/sutlac/components/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@konvotech/sutlac/components/input-otp";

export function InputOtpDemo() {
  const [value, setValue] = React.useState("");

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="otp-demo">Verification code</FieldLabel>
      <InputOTP
        id="otp-demo"
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={setValue}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription>
        {value.length === 6 ? `Entered ${value}.` : "Enter the 6-digit code we sent you."}
      </FieldDescription>
    </Field>
  );
}
