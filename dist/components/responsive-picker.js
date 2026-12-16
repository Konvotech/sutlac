"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { useIsMobile } from "../hooks/use-mobile.js";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, } from "./drawer.js";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger, } from "./popover.js";
/**
 * A picker behind a button: a `Popover` next to the trigger, and on phones a bottom `Drawer`
 * with a title, a scrolling body and a Done button. The content is the same in both.
 */
function ResponsivePicker({ trigger, title, description, open, defaultOpen = false, onOpenChange, layout = "auto", side = "bottom", align = "start", doneLabel: doneLabelProp, className, drawerClassName, children, }) {
    const strings = useStrings();
    const doneLabel = doneLabelProp ?? strings.done;
    const isMobile = useIsMobile();
    const [inner, setInner] = React.useState(defaultOpen);
    const shown = open ?? inner;
    const change = (next) => {
        setInner(next);
        onOpenChange?.(next);
    };
    const asDrawer = layout === "drawer" || (layout === "auto" && isMobile);
    if (asDrawer) {
        return (_jsxs(Drawer, { open: shown, onOpenChange: change, showSwipeHandle: true, children: [_jsx(DrawerTrigger, { render: trigger }), _jsxs(DrawerContent, { "data-responsive-picker": "drawer", children: [_jsxs(DrawerHeader, { children: [_jsx(DrawerTitle, { children: title }), description != null ? (_jsx(DrawerDescription, { className: "text-xs", children: description })) : null] }), _jsx(DrawerBody, { className: drawerClassName, children: children }), doneLabel !== false ? (_jsx(DrawerFooter, { children: _jsx(DrawerClose, { render: _jsx(Button, {}), children: doneLabel }) })) : null] })] }));
    }
    return (_jsxs(Popover, { open: shown, onOpenChange: change, children: [_jsx(PopoverTrigger, { render: trigger }), _jsxs(PopoverContent, { "data-responsive-picker": "popover", side: side, align: align, className: cn("w-80 max-w-(--available-width) gap-3 p-3", className), children: [_jsxs(PopoverHeader, { children: [_jsx(PopoverTitle, { children: title }), description != null ? (_jsx(PopoverDescription, { className: "text-xs", children: description })) : null] }), children] })] }));
}
export { ResponsivePicker };
