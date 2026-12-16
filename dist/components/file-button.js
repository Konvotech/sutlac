"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { Upload02 } from "@konvotech/sutlac-icons";
import { useStrings } from "../lib/strings.js";
import { Button } from "./button.js";
/**
 * A `Button` that opens the file picker and hands back the chosen files. The file input is
 * hidden, so the button looks and behaves like any other; the same file can be chosen again.
 */
function FileButton({ onFiles, accept, multiple = false, capture, icon = _jsx(Upload02, { "data-icon": "inline-start", "aria-hidden": "true" }), children, onClick, disabled, ...props }) {
    const strings = useStrings();
    const input = React.useRef(null);
    return (_jsxs(_Fragment, { children: [_jsx("input", { ref: input, "data-slot": "file-button-input", type: "file", hidden: true, tabIndex: -1, "aria-hidden": "true", accept: accept, multiple: multiple, capture: capture, disabled: disabled, onChange: (event) => {
                    const files = Array.from(event.target.files ?? []);
                    // Clear it, so choosing the same file again is a change too.
                    event.target.value = "";
                    if (files.length > 0)
                        onFiles(files);
                } }), _jsxs(Button, { "data-slot": "file-button", ...props, type: "button", disabled: disabled, onClick: (event) => {
                    onClick?.(event);
                    if (!event.defaultPrevented)
                        input.current?.click();
                }, children: [icon, children ?? strings.upload] })] }));
}
export { FileButton };
