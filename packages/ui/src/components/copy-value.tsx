"use client";

import * as React from "react";
import { Check01 as Check, CopyLeft as Copy } from "@konvotech/sutlac-icons";

import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { toast } from "./sonner.js";

/**
 * A value that copies itself when clicked: a branch name, an id, a command. It reads as the
 * text it sits in (give it `font-mono` or a colour with `className`), shows a copy glyph, and
 * confirms with a toast and a check mark.
 */
function CopyValue({
  value,
  children,
  label: labelProp,
  copiedMessage: copiedMessageProp,
  errorMessage: errorMessageProp,
  icon,
  hint = true,
  notify = true,
  onCopy,
  onClick,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "onCopy"> & {
  /** What goes on the clipboard, and what is shown unless there are children. */
  value: string;
  /** What the button does, e.g. "Copy branch name": its tooltip and accessible name. */
  label?: string;
  /** The toast once the value is on the clipboard, e.g. "Branch name copied". */
  copiedMessage?: React.ReactNode;
  /** The toast when the browser refuses the clipboard. */
  errorMessage?: React.ReactNode;
  /** Shown before the value. */
  icon?: React.ReactNode;
  /** The copy glyph after the value. Without it only the tooltip says that a click copies. */
  hint?: boolean;
  /** `false` skips the toasts; the check mark and `onCopy` still report the result. */
  notify?: boolean;
  /** Called with the value once it is on the clipboard. */
  onCopy?: (value: string) => void;
}) {
  const strings = useStrings();
  const label = labelProp ?? strings.copy;
  const copiedMessage = copiedMessageProp ?? strings.copied;
  const errorMessage = errorMessageProp ?? strings.copyFailed;
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      if (notify) toast.error(errorMessage);
      return;
    }
    setCopied(true);
    onCopy?.(value);
    if (notify) toast.success(copiedMessage);
  };

  return (
    <button
      type="button"
      data-slot="copy-value"
      data-copied={copied || undefined}
      title={label}
      className={cn(
        "group/copy-value inline-flex max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-sm text-left align-bottom text-foreground/80 outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) void copy();
      }}
      {...props}
    >
      {icon}
      <span data-slot="copy-value-text" className="truncate">
        {children ?? value}
      </span>
      {hint ? (
        <span
          data-slot="copy-value-hint"
          aria-hidden="true"
          className="flex shrink-0 text-muted-foreground transition-colors group-hover/copy-value:text-foreground [&_svg:not([class*='size-'])]:size-3"
        >
          {copied ? <Check /> : <Copy />}
        </span>
      ) : null}
      {/* Read after the value, apart from it: "fix/login, Copy branch name". */}
      <span className="sr-only">, {label}</span>
      {notify ? null : (
        <span aria-live="polite" className="sr-only">
          {copied ? copiedMessage : ""}
        </span>
      )}
    </button>
  );
}

export { CopyValue };
