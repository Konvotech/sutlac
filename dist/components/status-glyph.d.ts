import * as React from "react";
type StatusGlyphStatus = "running" | "failed" | "done" | "cancelled" | "idle" | "unread" | "warm";
/**
 * The state of a row in a list (a run, a chat, a job) as a small glyph in a fixed 16px box, so
 * titles line up whatever the state. Each status has its own shape as well as its own colour,
 * so a list reads without colour vision.
 */
declare function StatusGlyph({ status, label, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & {
    status: StatusGlyphStatus;
    /**
     * Spoken instead of the status's own word ("Running", "Failed"…). Pass `null` where the row
     * already says the status in text, which makes the glyph decoration.
     */
    label?: string | null;
}): React.JSX.Element;
export { StatusGlyph, type StatusGlyphStatus };
