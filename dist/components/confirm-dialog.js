"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, } from "./alert-dialog.js";
import { useStrings } from "../lib/strings.js";
/**
 * Asks before a destructive action, in an alert dialog. Without a `trigger`, the caller opens it
 * with `open` and `onOpenChange`.
 */
function ConfirmDialog({ trigger, title, description, confirmLabel, cancelLabel, variant = "destructive", onConfirm, open: controlledOpen, onOpenChange, backdrop, }) {
    const strings = useStrings();
    const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
    const open = controlledOpen ?? uncontrolledOpen;
    const setOpen = (next) => {
        setUncontrolledOpen(next);
        onOpenChange?.(next);
    };
    const [pending, setPending] = useState(false);
    const confirm = async () => {
        setPending(true);
        let result;
        try {
            result = await onConfirm();
        }
        catch {
            // Stay open so the member can retry or cancel; onConfirm reports its own errors.
            return;
        }
        finally {
            setPending(false);
        }
        if (result === false)
            return;
        setOpen(false);
    };
    return (_jsxs(AlertDialog, { open: open, onOpenChange: (next) => setOpen(next), children: [trigger ? _jsx(AlertDialogTrigger, { render: trigger }) : null, _jsxs(AlertDialogContent, { "data-slot": "confirm-dialog", ...(backdrop ? { backdrop } : {}), children: [_jsxs(AlertDialogHeader, { children: [_jsx(AlertDialogTitle, { children: title }), description ? _jsx(AlertDialogDescription, { children: description }) : null] }), _jsxs(AlertDialogFooter, { children: [_jsx(AlertDialogCancel, { children: cancelLabel ?? strings.cancel }), _jsx(AlertDialogAction, { variant: variant, disabled: pending, "aria-busy": pending || undefined, onClick: () => void confirm(), children: confirmLabel ?? strings.confirm })] })] })] }));
}
export { ConfirmDialog };
