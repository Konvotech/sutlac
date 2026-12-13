"use client";

import { cn } from "../lib/utils.js";
import { useStrings } from "../lib/strings.js";
import { Loader01 as Spin } from "@konvotech/sutlac-icons";

/** A spinning status icon, announced as "Loading" (the `loading` string) unless `aria-label` says otherwise. */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const strings = useStrings();
  return (
    <Spin
      data-slot="spinner"
      role="status"
      aria-label={strings.loading}
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  );
}

export { Spinner };
