"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useStrings } from "../lib/strings.js";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, } from "./dialog.js";
import { Button } from "./button.js";
import { Input } from "./input.js";
import { Label } from "./label.js";
/**
 * Asks for one line of text, to create or rename something: a title, a labelled field, and
 * Cancel and Save. Opens from `trigger`, or from the caller with `open` and `onOpenChange`.
 */
function PromptDialog({ trigger, title, description, label, hideLabel = false, placeholder, initialValue = "", submitLabel, cancelLabel, onSubmit, required = true, trim = true, inputProps, backdrop, open: controlledOpen, defaultOpen = false, onOpenChange, className, }) {
    const strings = useStrings();
    const id = React.useId();
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const open = controlledOpen ?? uncontrolledOpen;
    const setOpen = (next) => {
        setUncontrolledOpen(next);
        onOpenChange?.(next);
    };
    const [value, setValue] = React.useState(initialValue);
    // Start from initialValue each time the dialog opens.
    const [wasOpen, setWasOpen] = React.useState(open);
    if (open !== wasOpen) {
        setWasOpen(open);
        if (open)
            setValue(initialValue);
    }
    const [pending, setPending] = React.useState(false);
    // Enter that ends an IME composition (Japanese, Chinese, …) picks the text; it does not submit.
    const composing = React.useRef(false);
    const submitted = trim ? value.trim() : value;
    const submit = async (event) => {
        event.preventDefault();
        if (composing.current || pending || (required && !submitted))
            return;
        setPending(true);
        let result;
        try {
            result = await onSubmit(submitted);
        }
        catch {
            // Stay open so the member can retry or cancel; onSubmit reports its own errors.
            return;
        }
        finally {
            setPending(false);
        }
        if (result === false)
            return;
        setOpen(false);
    };
    return (_jsxs(Dialog, { open: open, onOpenChange: (next) => setOpen(next), children: [trigger ? _jsx(DialogTrigger, { render: trigger }) : null, _jsx(DialogContent, { "data-slot": "prompt-dialog", className: className, ...(backdrop ? { backdrop } : {}), children: _jsxs("form", { className: "grid gap-6", noValidate: true, onSubmit: (event) => {
                        event.stopPropagation();
                        void submit(event);
                    }, children: [_jsxs(DialogHeader, { children: [_jsx(DialogTitle, { children: title }), description ? _jsx(DialogDescription, { children: description }) : null] }), _jsxs("div", { className: "grid gap-2", children: [_jsx(Label, { htmlFor: id, className: hideLabel ? "sr-only" : undefined, children: label }), _jsx(Input, { "data-slot": "prompt-dialog-input", autoComplete: "off", ...inputProps, id: id, placeholder: placeholder, value: value, 
                                    // Read-only rather than disabled, so the field keeps the focus while it saves.
                                    readOnly: pending, onChange: (event) => setValue(event.target.value), onCompositionStart: (event) => {
                                        composing.current = true;
                                        inputProps?.onCompositionStart?.(event);
                                    }, onCompositionEnd: (event) => {
                                        composing.current = false;
                                        inputProps?.onCompositionEnd?.(event);
                                    } })] }), _jsxs(DialogFooter, { children: [_jsx(Button, { type: "button", variant: "outline", onClick: () => setOpen(false), children: cancelLabel ?? strings.cancel }), _jsx(Button, { type: "submit", "data-slot": "prompt-dialog-submit", disabled: pending || (required && !submitted), "aria-busy": pending || undefined, children: submitLabel ?? strings.save })] })] }) })] }));
}
export { PromptDialog };
