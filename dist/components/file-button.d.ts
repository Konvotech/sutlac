import * as React from "react";
import { Button } from "./button.js";
type FileButtonProps = Omit<React.ComponentProps<typeof Button>, "type" | "render" | "nativeButton" | "children"> & {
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
declare function FileButton({ onFiles, accept, multiple, capture, icon, children, onClick, disabled, ...props }: FileButtonProps): React.JSX.Element;
export { FileButton, type FileButtonProps };
