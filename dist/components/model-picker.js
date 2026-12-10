"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { Check01 as Check, ChevronDown } from "@konvotech/sutlac-icons";
import { Button } from "./button.js";
import { Command, CommandInput } from "./command.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { Spinner } from "./spinner.js";
import { cn } from "../lib/utils.js";
const REASONING_LEVEL_LABELS = {
    off: "Off",
    minimal: "Minimal",
    low: "Low",
    medium: "Medium",
    high: "High",
    xhigh: "Extra high",
    max: "Max",
};
function supportedReasoningLevel(capability, level) {
    if (capability?.mode !== "selectable")
        return undefined;
    return level && capability.levels.includes(level) ? level : capability.defaultLevel;
}
export function ModelPicker({ models, value, defaultValue, capabilities, reasoningLevel, disabled = false, variant = "outline", size = "default", className, align = "start", openRequest = 0, onSelectionChange, }) {
    const capabilityByModel = React.useMemo(() => new Map(capabilities.map((capability) => [capability.modelId, capability.reasoning])), [capabilities]);
    const appliedModelId = (value && models.some((model) => model.id === value) ? value : undefined) ??
        (defaultValue && models.some((model) => model.id === defaultValue)
            ? defaultValue
            : undefined) ??
        models[0]?.id;
    const appliedCapability = appliedModelId ? capabilityByModel.get(appliedModelId) : undefined;
    if (appliedModelId && !appliedCapability)
        throw new Error(`Missing capability for allowed model ${appliedModelId}.`);
    const appliedReasoningLevel = supportedReasoningLevel(appliedCapability, reasoningLevel);
    const [open, setOpen] = React.useState(false);
    const [openSubmenuId, setOpenSubmenuId] = React.useState();
    const [query, setQuery] = React.useState("");
    const [pendingSelection, setPendingSelection] = React.useState();
    const searchInputRef = React.useRef(null);
    const selected = models.find((model) => model.id === appliedModelId);
    const modelLabel = selected?.displayName ?? appliedModelId ?? "Select model";
    const appliedLevelLabel = appliedReasoningLevel
        ? REASONING_LEVEL_LABELS[appliedReasoningLevel]
        : appliedCapability?.mode === "fixed"
            ? "Fixed"
            : undefined;
    const label = appliedLevelLabel ? `${modelLabel} · ${appliedLevelLabel}` : modelLabel;
    const hasMultipleChoices = models.length > 1 ||
        (appliedCapability?.mode === "selectable" && appliedCapability.levels.length > 1);
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const filteredModels = normalizedQuery
        ? models.filter((model) => `${model.displayName} ${model.id}`.toLocaleLowerCase().includes(normalizedQuery))
        : models;
    React.useEffect(() => {
        if (disabled)
            setOpen(false);
    }, [disabled]);
    React.useEffect(() => {
        if (openRequest > 0 && !disabled && hasMultipleChoices)
            setOpen(true);
        // Only a new request opens the picker; later choice changes must not reopen it.
    }, [openRequest]);
    const apply = async (selection) => {
        if (pendingSelection)
            return;
        setPendingSelection(selection);
        try {
            await onSelectionChange(selection);
            setOpen(false);
            setOpenSubmenuId(undefined);
        }
        catch {
            // The parent reports the error. Keep the menu open so the selection can be retried.
        }
        finally {
            setPendingSelection(undefined);
        }
    };
    return (_jsxs(Popover, { open: open, onOpenChange: (nextOpen) => {
            if (!nextOpen && pendingSelection)
                return;
            setOpen(nextOpen);
            if (!nextOpen) {
                setQuery("");
                setOpenSubmenuId(undefined);
            }
        }, children: [_jsxs(PopoverTrigger, { render: _jsx(Button, { type: "button", variant: variant, size: size, className: cn("min-w-0 gap-2 overflow-hidden justify-between", className), disabled: disabled || !hasMultipleChoices, "aria-label": `Model: ${label}`, onClick: () => setOpen(true) }), children: [_jsx("span", { className: "min-w-0 flex-1 truncate text-left", children: label }), _jsx(ChevronDown, { "aria-hidden": "true", "data-icon": "inline-end" })] }), _jsx(PopoverContent, { initialFocus: searchInputRef, align: align, side: "top", className: "w-[min(20rem,var(--available-width))] gap-0 p-1", children: _jsxs(Command, { shouldFilter: false, className: "rounded-md! p-0", children: [_jsx(CommandInput, { ref: searchInputRef, value: query, onValueChange: (value) => {
                                setQuery(value);
                                setOpenSubmenuId(undefined);
                            }, placeholder: "Search allowed models\u2026", "aria-label": "Search allowed models", className: "text-xs" }), _jsx("div", { className: "no-scrollbar max-h-72 overflow-x-hidden overflow-y-auto py-0.5", children: filteredModels.length === 0 ? (_jsx("div", { className: "py-6 text-center text-xs text-muted-foreground", children: "No allowed models found." })) : (_jsxs("div", { role: "menu", "aria-label": "Allowed models", children: [_jsx("div", { className: "px-2 py-1 text-[11px] font-medium text-muted-foreground", children: "Allowed models" }), filteredModels.map((model) => {
                                        const capability = capabilityByModel.get(model.id);
                                        if (!capability)
                                            throw new Error(`Missing capability for allowed model ${model.id}.`);
                                        const isApplied = model.id === appliedModelId;
                                        const isPending = pendingSelection?.modelId === model.id;
                                        const row = (_jsxs(_Fragment, { children: [_jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [_jsx("span", { className: "truncate text-xs font-medium", children: model.displayName }), _jsxs("span", { className: "truncate text-[11px] text-muted-foreground", children: [model.id, model.id === defaultValue ? " · Default" : ""] })] }), isPending ? (_jsx(Spinner, { "aria-label": `Applying ${model.displayName}`, className: "size-3.5" })) : isApplied ? (_jsx(Check, { "aria-hidden": "true", className: "ml-auto size-3.5 shrink-0" })) : null] }));
                                        if (capability.mode !== "selectable")
                                            return (_jsx("button", { type: "button", role: "menuitem", "aria-label": `${model.displayName} ${model.id}`, "data-checked": isApplied, disabled: Boolean(pendingSelection), "aria-disabled": Boolean(pendingSelection), className: "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left outline-hidden focus:bg-accent disabled:opacity-50", onClick: () => void apply({ modelId: model.id }), children: row }, model.id));
                                        const currentLevel = supportedReasoningLevel(capability, isApplied ? reasoningLevel : undefined);
                                        return (_jsxs(Popover, { open: openSubmenuId === model.id, onOpenChange: (nextOpen) => setOpenSubmenuId((current) => nextOpen ? model.id : current === model.id ? undefined : current), children: [_jsxs(PopoverTrigger, { "aria-haspopup": "menu", render: _jsx("button", { type: "button", role: "menuitem", "aria-label": `${model.displayName} ${model.id}`, "data-checked": isApplied, disabled: Boolean(pendingSelection), "aria-disabled": Boolean(pendingSelection), className: "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left outline-hidden focus:bg-accent disabled:opacity-50", onClick: () => setOpenSubmenuId(model.id), onFocus: () => setOpenSubmenuId(model.id), onMouseEnter: () => setOpenSubmenuId(model.id) }), children: [row, _jsx(ChevronDown, { "aria-hidden": "true", className: "size-3.5 -rotate-90" })] }), _jsx(PopoverContent, { initialFocus: false, finalFocus: false, side: "right", align: "start", className: "min-w-36 gap-0 p-1", children: _jsx("div", { role: "menu", "aria-label": `${model.displayName} reasoning`, children: capability.levels.map((level) => (_jsxs("button", { type: "button", role: "menuitemradio", "aria-checked": currentLevel === level, disabled: Boolean(pendingSelection), className: "flex w-full items-center gap-3 rounded-sm px-2 py-1 text-left text-xs outline-hidden focus:bg-accent disabled:opacity-50", onClick: () => void apply({ modelId: model.id, reasoningLevel: level }), children: [_jsxs("span", { className: "flex-1", children: [REASONING_LEVEL_LABELS[level], level === capability.defaultLevel ? (_jsxs(_Fragment, { children: [" ", _jsx("span", { className: "text-muted-foreground", children: "\u00B7 Default" })] })) : null] }), isApplied && currentLevel === level ? (_jsx(Check, { "aria-hidden": "true", "data-reasoning-level-current": "", className: "size-3.5 shrink-0" })) : (_jsx("span", { "aria-hidden": "true", className: "size-3.5 shrink-0" }))] }, level))) }) })] }, model.id));
                                    })] })) })] }) })] }));
}
