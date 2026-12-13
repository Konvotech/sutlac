"use client";

import * as React from "react";
import { Upload02 } from "@konvotech/sutlac-icons";

import { useStrings } from "../lib/strings.js";
import { Button } from "./button.js";

type FileButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "type" | "render" | "nativeButton" | "children"
> & {
  /** Called with the chosen files, in order; not called when the member cancels the picker. */
  onFiles: (files: File[]) => void;
  /** The file types the picker offers, as for `<input type="file">`: `"image/*,.pdf"`. */
  accept?: string;
  /** Lets the member choose several files. Default `false`. */
  multiple?: boolean;
  /** On phones, opens the camera or microphone instead of the files (`<input capture>`). */
  capture?: React.InputHTMLAttributes<HTMLInputElement>["capture"];
  /** Before the text. Default: an upload arrow; `null` for none. */
  icon?: React.ReactNode;
  /** The text. Default: the `upload` string ("Upload"). */
  children?: React.ReactNode;
};

/**
 * A `Button` that opens the file picker and hands back the chosen files. The file input is
 * hidden, so the button looks and behaves like any other; the same file can be chosen again.
 */
function FileButton({
  onFiles,
  accept,
  multiple = false,
  capture,
  icon = <Upload02 data-icon="inline-start" aria-hidden="true" />,
  children,
  onClick,
  disabled,
  ...props
}: FileButtonProps) {
  const strings = useStrings();
  const input = React.useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={input}
        data-slot="file-button-input"
        type="file"
        hidden
        tabIndex={-1}
        aria-hidden="true"
        accept={accept}
        multiple={multiple}
        capture={capture}
        disabled={disabled}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          // Clear it, so choosing the same file again is a change too.
          event.target.value = "";
          if (files.length > 0) onFiles(files);
        }}
      />
      <Button
        data-slot="file-button"
        {...props}
        type="button"
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) input.current?.click();
        }}
      >
        {icon}
        {children ?? strings.upload}
      </Button>
    </>
  );
}

export { FileButton, type FileButtonProps };
