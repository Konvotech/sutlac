import * as React from "react";
import { Check01, X01 } from "@konvotech/sutlac-icons";

import { cn } from "../lib/utils.js";

type StatusGlyphStatus = "running" | "failed" | "done" | "cancelled" | "idle" | "unread" | "warm";

const STATUS_LABELS: Record<StatusGlyphStatus, string> = {
  running: "Running",
  failed: "Failed",
  done: "Done",
  cancelled: "Cancelled",
  idle: "Idle",
  unread: "Unread",
  warm: "Warm",
};

const DOT = "block size-2 rounded-full";

function Glyph({ status }: { status: StatusGlyphStatus }) {
  switch (status) {
    case "running":
      // A ring, not a dot. The ripple stops under reduced motion and the ring stays.
      return (
        <span className="relative block size-2.5 text-info">
          <span className="absolute inset-0 animate-ping rounded-full border border-current motion-reduce:hidden" />
          <span className="block size-full rounded-full border-2 border-current" />
        </span>
      );
    case "failed":
      return <X01 className="size-3.5 text-destructive" strokeWidth={2.5} />;
    case "done":
      return <Check01 className="size-3.5 text-success" strokeWidth={2.5} />;
    case "cancelled":
      return <span className="block size-2 rounded-[2px] bg-muted-foreground/70" />;
    case "idle":
      return <span className={cn(DOT, "border border-muted-foreground/70")} />;
    case "unread":
      return <span className={cn(DOT, "bg-primary")} />;
    case "warm":
      // Alive but not working: a dot with a steady glow that slowly breathes.
      return (
        <span className="relative block size-2 text-warning">
          <span className="absolute -inset-0.5 animate-pulse rounded-full bg-current opacity-40 blur-[2px] motion-reduce:animate-none" />
          <span className="relative block size-full rounded-full bg-current" />
        </span>
      );
  }
}

/**
 * The state of a row in a list (a run, a chat, a job) as a small glyph in a fixed 16px box, so
 * titles line up whatever the state. Each status has its own shape as well as its own colour,
 * so a list reads without colour vision.
 */
function StatusGlyph({
  status,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  status: StatusGlyphStatus;
  /**
   * Spoken instead of the status's own word ("Running", "Failed"…). Pass `null` where the row
   * already says the status in text, which makes the glyph decoration.
   */
  label?: string | null;
}) {
  const spoken = label === undefined ? STATUS_LABELS[status] : label;
  return (
    <span
      data-slot="status-glyph"
      data-status={status}
      {...(spoken ? { role: "img", "aria-label": spoken } : { "aria-hidden": true })}
      className={cn("inline-grid size-4 shrink-0 place-items-center", className)}
      {...props}
    >
      <Glyph status={status} />
    </span>
  );
}

export { StatusGlyph, type StatusGlyphStatus };
