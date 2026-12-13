import * as React from "react";
/**
 * Three soft dots for "someone is writing": the other side of a chat, an agent that has not
 * produced text yet. It is a status, announced once as `label`. `variant="plain"` drops the
 * pill, for use inside a bubble or a line of text.
 */
declare function TypingIndicator({ label, variant, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & {
    /** What screen readers announce, e.g. "The assistant is writing". */
    label?: string;
    variant?: "bubble" | "plain";
}): React.JSX.Element;
export { TypingIndicator };
