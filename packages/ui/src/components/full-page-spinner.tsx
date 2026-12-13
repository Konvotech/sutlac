"use client";

import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Spinner } from "./spinner.js";

/** Fills the viewport with a centred spinner while the app or a route loads. */
function FullPageSpinner({ label, className }: { label?: string; className?: string }) {
  const strings = useStrings();
  return (
    <div
      data-slot="full-page-spinner"
      role="status"
      className={cn("flex min-h-svh items-center justify-center text-muted-foreground", className)}
    >
      {/* The wrapper is the status region and carries the label, so the icon stays decorative. */}
      <Spinner className="size-5" role={undefined} aria-label={undefined} aria-hidden />
      <span className="sr-only">{label ?? strings.loading}</span>
    </div>
  );
}

export { FullPageSpinner };
