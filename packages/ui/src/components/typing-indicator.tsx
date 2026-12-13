"use client";

import * as React from "react";

import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";

const DOT_DELAYS = [0, 160, 320] as const;

/**
 * Three soft dots for "someone is writing": the other side of a chat, an agent that has not
 * produced text yet. It is a status, announced once as `label`. `variant="plain"` drops the
 * pill, for use inside a bubble or a line of text.
 */
function TypingIndicator({
  label,
  variant = "bubble",
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** What screen readers announce, e.g. "The assistant is writing". */
  label?: string;
  variant?: "bubble" | "plain";
}) {
  const strings = useStrings();
  return (
    <span
      data-slot="typing-indicator"
      data-variant={variant}
      role="status"
      className={cn(
        "inline-flex items-center gap-1 align-middle data-[variant=bubble]:h-6 data-[variant=bubble]:rounded-full data-[variant=bubble]:bg-secondary data-[variant=bubble]:px-2.5",
        className,
      )}
      {...props}
    >
      {DOT_DELAYS.map((delay) => (
        <span
          key={delay}
          aria-hidden="true"
          data-slot="typing-indicator-dot"
          className="size-1.5 animate-pulse rounded-full bg-muted-foreground motion-reduce:animate-none"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
      <span className="sr-only">{label ?? strings.typing}</span>
    </span>
  );
}

export { TypingIndicator };
