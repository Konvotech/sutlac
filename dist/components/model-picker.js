"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Check01 as Check, ChevronDown, Lock01 as Lock } from "@konvotech/sutlac-icons";
import { useIsMobile } from "../hooks/use-mobile.js";
import { Button } from "./button.js";
import { Command, CommandInput } from "./command.js";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, } from "./drawer.js";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "./item.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { RadioGroup, RadioGroupItem } from "./radio-group.js";
import { Spinner } from "./spinner.js";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip.js";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
/** The English names of the reasoning levels. */
export const defaultReasoningLevelLabels = {
    off: "Off",
    minimal: "Minimal",
    low: "Low",
    medium: "Medium",
    high: "High",
    xhigh: "Extra high",
    max: "Max",
};
const DEFAULT_LABELS = {
    title: "Model",
    description: "Choose a model and how hard it thinks.",
    group: "Group",
    model: "Model",
    reasoning: "Reasoning",
    done: "Done",
    search: "Search allowed models…",
    list: "Allowed models",
    empty: "No allowed models found.",
    default: "Default",
    fixed: "Fixed",
    placeholder: "Select model",
};
/** An implicit group for the flat `models` list: it has no header and reports no `groupId`. */
const FLAT_GROUP_ID = "";
function supportedReasoningLevel(capability, level) {
    if (capability?.mode !== "selectable")
        return undefined;
    return level && capability.levels.includes(level) ? level : capability.defaultLevel;
}
const selectable = (group, model) => !group.disabled && !model.disabled;
/** The model a group starts with when the user switches to it. */
function preferredModel(group) {
    const usable = group.models.filter((model) => selectable(group, model));
    return (usable.find((model) => model.id === group.preferredValue) ??
        usable.find((model) => model.id === group.defaultValue) ??
        usable[0]);
}
/** A brand icon or other mark in a fixed square, so the names next to it line up. */
function ModelIcon({ icon, small = false }) {
    return (_jsx("span", { "aria-hidden": "true", "data-slot": "model-picker-icon", className: cn("flex shrink-0 items-center justify-center *:max-h-full *:max-w-full [&_svg]:size-full!", small ? "size-3.5" : "size-4"), children: icon }));
}
function rowKey(groupId, modelId) {
    return `${groupId}\u0000${modelId}`;
}
export function ModelPicker({ models, groups: groupsProp, value, group: groupValue, defaultValue, capabilities = [], reasoningLevel, disabled = false, variant = "outline", size = "default", className, align = "start", openRequest = 0, triggerPrefix, layout = "auto", showGroupInTrigger, groupLocked = false, groupLockedReason, labels: labelsProp, onSelectionChange, }) {
    const strings = useStrings();
    const labels = {
        ...DEFAULT_LABELS,
        ...strings.modelPicker,
        ...labelsProp,
        // Merged per level: a provider that names some levels and a prop that names others combine.
        levels: {
            ...defaultReasoningLevelLabels,
            ...strings.modelPicker.levels,
            ...labelsProp?.levels,
        },
    };
    const grouped = groupsProp !== undefined;
    const groups = React.useMemo(() => groupsProp ?? [
        {
            id: FLAT_GROUP_ID,
            label: "",
            models: models ?? [],
            ...(defaultValue !== undefined ? { defaultValue } : {}),
        },
    ], [groupsProp, models, defaultValue]);
    const capabilityByModel = React.useMemo(() => new Map(capabilities.map((capability) => [capability.modelId, capability.reasoning])), [capabilities]);
    const capabilityOf = (model) => {
        const capability = model.reasoning ?? capabilityByModel.get(model.id);
        if (!capability)
            throw new Error(`Missing capability for allowed model ${model.id}.`);
        return capability;
    };
    const isMobile = useIsMobile();
    const useDrawer = layout === "drawer" || (layout === "auto" && isMobile);
    // The group and model in use: `value` where it is offered, else the default, else the first.
    const appliedGroup = groups.find((group) => grouped && group.id === groupValue) ??
        groups.find((group) => value !== undefined && group.models.some((m) => m.id === value)) ??
        groups.find((group) => !group.disabled) ??
        groups[0];
    const groupModels = appliedGroup?.models ?? [];
    const appliedModel = groupModels.find((model) => model.id === value) ??
        groupModels.find((model) => model.id === (appliedGroup?.defaultValue ?? defaultValue)) ??
        groupModels[0];
    const appliedModelId = appliedModel?.id;
    // A locked group is the only one offered: the others are neither listed nor counted.
    const locked = grouped && groupLocked && appliedGroup !== undefined;
    const offeredGroups = locked ? [appliedGroup] : groups;
    const lockReason = locked && groupLockedReason != null ? groupLockedReason : undefined;
    const lockReasonId = React.useId();
    const appliedCapability = appliedModel ? capabilityOf(appliedModel) : undefined;
    const appliedReasoningLevel = supportedReasoningLevel(appliedCapability, reasoningLevel);
    const [open, setOpen] = React.useState(false);
    const [openSubmenuId, setOpenSubmenuId] = React.useState();
    const [query, setQuery] = React.useState("");
    const [pendingSelection, setPendingSelection] = React.useState();
    const searchInputRef = React.useRef(null);
    const modelLabel = appliedModel?.displayName ?? appliedModelId ?? labels.placeholder;
    const appliedLevelLabel = appliedReasoningLevel
        ? labels.levels[appliedReasoningLevel]
        : appliedCapability?.mode === "fixed"
            ? labels.fixed
            : undefined;
    const namesGroup = grouped && appliedGroup !== undefined && (showGroupInTrigger ?? offeredGroups.length > 1);
    const label = [namesGroup ? appliedGroup.label : undefined, modelLabel, appliedLevelLabel]
        .filter(Boolean)
        .join(" · ");
    // The accessible name names the group even where the trigger does not show it (one group, or
    // `showGroupInTrigger={false}` with the group's mark as `triggerPrefix`).
    const accessibleLabel = [
        grouped && appliedGroup?.label ? appliedGroup.label : undefined,
        modelLabel,
        appliedLevelLabel,
    ]
        .filter(Boolean)
        .join(" · ");
    // The group's icon stands in for a model without one, unless the prefix already shows it.
    const triggerIcon = appliedModel?.icon ?? (grouped && triggerPrefix == null ? appliedGroup?.icon : undefined);
    const choosableModels = offeredGroups.reduce((count, group) => count + group.models.filter((model) => selectable(group, model)).length, 0);
    const hasMultipleChoices = choosableModels > 1 ||
        (appliedCapability?.mode === "selectable" && appliedCapability.levels.length > 1);
    const listHasIcons = offeredGroups.some((group) => group.models.some((model) => model.icon != null));
    React.useEffect(() => {
        if (disabled)
            setOpen(false);
    }, [disabled]);
    React.useEffect(() => {
        if (openRequest > 0 && !disabled)
            setOpen(true);
        // Only a new request opens the picker; later choice changes must not reopen it.
    }, [openRequest]);
    const withGroup = (selection, groupId) => grouped ? { ...selection, groupId } : selection;
    const apply = async (selection, { close = true } = {}) => {
        if (pendingSelection)
            return;
        setPendingSelection(selection);
        try {
            await onSelectionChange(selection);
            if (close) {
                setOpen(false);
                setOpenSubmenuId(undefined);
            }
        }
        catch {
            // The parent reports the error. Keep the menu open so the selection can be retried.
        }
        finally {
            setPendingSelection(undefined);
        }
    };
    const onOpenChange = (nextOpen) => {
        if (!nextOpen && pendingSelection)
            return;
        setOpen(nextOpen);
        if (!nextOpen) {
            setQuery("");
            setOpenSubmenuId(undefined);
        }
    };
    const trigger = (_jsx(Button, { type: "button", variant: variant, size: size, className: cn("min-w-0 gap-2 overflow-hidden justify-between", className), disabled: disabled || !hasMultipleChoices, 
        // A disabled trigger still shows why the group is locked: it keeps focus and hover.
        focusableWhenDisabled: lockReason !== undefined, "aria-label": `${labels.title}: ${accessibleLabel}`, "aria-describedby": lockReason !== undefined ? lockReasonId : undefined, "data-group-locked": locked ? "" : undefined, onClick: () => setOpen(true) }));
    const triggerContent = (_jsxs(_Fragment, { children: [lockReason !== undefined ? (_jsx("span", { id: lockReasonId, className: "sr-only", children: lockReason })) : null, triggerPrefix != null ? (_jsx("span", { "data-slot": "model-picker-prefix", className: "flex shrink-0 items-center gap-1.5 [&_svg:not([class*='size-'])]:size-4", children: triggerPrefix })) : null, triggerIcon != null ? _jsx(ModelIcon, { icon: triggerIcon, small: size === "xs" }) : null, _jsx("span", { className: "min-w-0 flex-1 truncate text-left", children: label }), _jsx(ChevronDown, { "aria-hidden": "true", "data-icon": "inline-end" })] }));
    /** The trigger, wrapped in the locked group's tooltip when there is a reason. */
    const withLockTooltip = (node) => lockReason !== undefined && appliedGroup ? (_jsxs(Tooltip, { disabled: open, children: [_jsx(TooltipTrigger, { render: node, children: triggerContent }), _jsxs(TooltipContent, { "data-model-picker-lock": "", className: "max-w-72 flex-col items-start gap-0.5 text-pretty", children: [appliedGroup.label ? _jsx("span", { className: "font-medium", children: appliedGroup.label }) : null, _jsx("span", { children: lockReason })] })] })) : (React.cloneElement(node, undefined, triggerContent));
    if (useDrawer) {
        return (_jsxs(Drawer, { open: open, onOpenChange: onOpenChange, showSwipeHandle: true, children: [withLockTooltip(_jsx(DrawerTrigger, { render: trigger })), _jsxs(DrawerContent, { "aria-busy": pendingSelection ? true : undefined, children: [_jsxs(DrawerHeader, { className: "text-left group-data-[swipe-axis=y]/drawer-popup:text-left", children: [_jsx(DrawerTitle, { children: labels.title }), _jsx(DrawerDescription, { className: "sr-only", children: labels.description })] }), _jsx(ModelPickerPanel, { grouped: grouped, groups: offeredGroups, locked: locked, lockReason: lockReason, appliedGroup: appliedGroup, appliedModel: appliedModel, appliedReasoningLevel: appliedReasoningLevel, pendingSelection: pendingSelection, labels: labels, capabilityOf: capabilityOf, onSelect: (selection) => void apply(selection, { close: false }) }), _jsx(DrawerFooter, { children: _jsxs(Button, { type: "button", onClick: () => onOpenChange(false), children: [pendingSelection ? _jsx(Spinner, { "data-icon": "inline-start" }) : null, labels.done] }) })] })] }));
    }
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matches = (model) => !normalizedQuery ||
        `${model.displayName} ${model.id}`.toLocaleLowerCase().includes(normalizedQuery);
    const filteredGroups = offeredGroups
        .map((group) => ({ group, models: group.models.filter(matches) }))
        .filter(({ group, models }) => models.length > 0 || (grouped && group.disabled && !normalizedQuery));
    const renderRow = (group, model) => {
        const capability = capabilityOf(model);
        const key = rowKey(group.id, model.id);
        const isApplied = group.id === appliedGroup?.id && model.id === appliedModelId;
        const isPending = pendingSelection?.modelId === model.id && (!grouped || pendingSelection.groupId === group.id);
        const canChoose = selectable(group, model);
        const isDefault = model.id === (group.defaultValue ?? defaultValue);
        const row = (_jsxs(_Fragment, { children: [listHasIcons ? _jsx(ModelIcon, { icon: model.icon }) : null, _jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [_jsx("span", { className: "truncate text-xs font-medium", children: model.displayName }), _jsx("span", { className: "truncate text-[11px] text-muted-foreground", children: !canChoose && model.disabledReason ? (model.disabledReason) : (_jsxs(_Fragment, { children: [model.id, isDefault ? ` · ${labels.default}` : ""] })) })] }), isPending ? (_jsx(Spinner, { "aria-label": `Applying ${model.displayName}`, className: "size-3.5" })) : isApplied ? (_jsx(Check, { "aria-hidden": "true", className: "ml-auto size-3.5 shrink-0" })) : null] }));
        const rowClassName = "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left outline-hidden focus:bg-accent disabled:opacity-50";
        if (capability.mode !== "selectable" || !canChoose)
            return (_jsx("button", { type: "button", role: "menuitem", "aria-label": `${model.displayName} ${model.id}`, "data-checked": isApplied, disabled: Boolean(pendingSelection) || !canChoose, "aria-disabled": Boolean(pendingSelection) || !canChoose, title: !canChoose ? model.disabledReason : undefined, className: rowClassName, onClick: () => void apply(withGroup({ modelId: model.id }, group.id)), children: row }, key));
        const currentLevel = supportedReasoningLevel(capability, isApplied ? reasoningLevel : undefined);
        return (_jsxs(Popover, { open: openSubmenuId === key, onOpenChange: (nextOpen) => setOpenSubmenuId((current) => (nextOpen ? key : current === key ? undefined : current)), children: [_jsxs(PopoverTrigger, { "aria-haspopup": "menu", render: _jsx("button", { type: "button", role: "menuitem", "aria-label": `${model.displayName} ${model.id}`, "data-checked": isApplied, disabled: Boolean(pendingSelection), "aria-disabled": Boolean(pendingSelection), className: rowClassName, onClick: () => setOpenSubmenuId(key), onFocus: () => setOpenSubmenuId(key), onMouseEnter: () => setOpenSubmenuId(key) }), children: [row, _jsx(ChevronDown, { "aria-hidden": "true", className: "size-3.5 -rotate-90" })] }), _jsx(PopoverContent, { initialFocus: false, finalFocus: false, side: "right", align: "start", className: "min-w-36 gap-0 p-1", children: _jsx("div", { role: "menu", "aria-label": `${model.displayName} reasoning`, children: capability.levels.map((level) => (_jsxs("button", { type: "button", role: "menuitemradio", "aria-checked": currentLevel === level, disabled: Boolean(pendingSelection), className: "flex w-full items-center gap-3 rounded-sm px-2 py-1 text-left text-xs outline-hidden focus:bg-accent disabled:opacity-50", onClick: () => void apply(withGroup({ modelId: model.id, reasoningLevel: level }, group.id)), children: [_jsxs("span", { className: "flex-1", children: [labels.levels[level], level === capability.defaultLevel ? (_jsxs(_Fragment, { children: [" ", _jsxs("span", { className: "text-muted-foreground", children: ["\u00B7 ", labels.default] })] })) : null] }), isApplied && currentLevel === level ? (_jsx(Check, { "aria-hidden": "true", "data-reasoning-level-current": "", className: "size-3.5 shrink-0" })) : (_jsx("span", { "aria-hidden": "true", className: "size-3.5 shrink-0" }))] }, level))) }) })] }, key));
    };
    return (_jsxs(Popover, { open: open, onOpenChange: onOpenChange, children: [withLockTooltip(_jsx(PopoverTrigger, { render: trigger })), _jsx(PopoverContent, { initialFocus: searchInputRef, align: align, side: "top", className: "w-[min(20rem,var(--available-width))] gap-0 p-1", children: _jsxs(Command, { shouldFilter: false, className: "rounded-md! p-0", children: [_jsx(CommandInput, { ref: searchInputRef, value: query, onValueChange: (value) => {
                                setQuery(value);
                                setOpenSubmenuId(undefined);
                            }, placeholder: labels.search, "aria-label": labels.search.replace(/…$/, ""), className: "text-xs" }), _jsx("div", { "data-slot": "model-picker-list", className: "no-scrollbar max-h-72 overflow-x-hidden overflow-y-auto overscroll-contain py-0.5", children: filteredGroups.length === 0 ? (_jsx("div", { className: "py-6 text-center text-xs text-muted-foreground", children: labels.empty })) : (_jsx("div", { role: "menu", "aria-label": labels.list, children: grouped ? (filteredGroups.map(({ group, models: groupModels }) => (_jsx(ModelPickerGroupSection, { group: group, locked: locked, lockReason: lockReason, children: group.disabled ? null : groupModels.map((model) => renderRow(group, model)) }, group.id)))) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "px-2 py-1 text-[11px] font-medium text-muted-foreground", children: labels.list }), filteredGroups[0].models.map((model) => renderRow(groups[0], model))] })) })) })] }) })] }));
}
function ModelPickerGroupSection({ group, locked = false, lockReason, children, }) {
    const id = React.useId();
    return (_jsxs("div", { role: "group", "aria-labelledby": id, "data-slot": "model-picker-group", "data-disabled": group.disabled ? "" : undefined, "data-locked": locked ? "" : undefined, className: "not-first:mt-1 not-first:border-t not-first:pt-1", children: [_jsxs("div", { id: id, className: cn("flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium text-muted-foreground", group.disabled && "opacity-50"), children: [group.icon != null ? _jsx(ModelIcon, { icon: group.icon, small: true }) : null, _jsx("span", { className: "truncate", children: group.label }), locked ? _jsx(Lock, { "aria-hidden": "true", className: "size-3 shrink-0" }) : null] }), group.disabled && group.disabledReason ? (_jsx("p", { className: "px-2 pb-1.5 text-[11px] text-pretty text-muted-foreground", children: group.disabledReason })) : locked && lockReason != null ? (_jsx("p", { "data-slot": "model-picker-lock-reason", className: "px-2 pb-1.5 text-[11px] text-pretty text-muted-foreground", children: lockReason })) : null, children] }));
}
function PanelSection({ title, children, }) {
    const id = React.useId();
    return (_jsxs("section", { className: "flex min-w-0 flex-col gap-2", "aria-labelledby": id, children: [_jsx("h3", { id: id, className: "text-xs font-medium text-muted-foreground", children: title }), children(id)] }));
}
/** The drawer layout's body: groups and reasoning levels as toggle groups, models as radio rows. */
function ModelPickerPanel({ grouped, groups, locked, lockReason, appliedGroup, appliedModel, appliedReasoningLevel, pendingSelection, labels, capabilityOf, onSelect, }) {
    // While a change is applied, show it: a refusal brings the applied one back.
    const shownGroup = (pendingSelection && grouped
        ? groups.find((group) => group.id === pendingSelection.groupId)
        : undefined) ?? appliedGroup;
    const shownModel = (pendingSelection
        ? shownGroup?.models.find((model) => model.id === pendingSelection.modelId)
        : undefined) ?? appliedModel;
    const shownCapability = shownModel ? capabilityOf(shownModel) : undefined;
    const shownLevel = pendingSelection
        ? supportedReasoningLevel(shownCapability, pendingSelection.reasoningLevel)
        : appliedReasoningLevel;
    const busy = Boolean(pendingSelection);
    const unavailable = groups.filter((group) => group.disabled);
    // Only the shown group's models are listed, so only they need to line up.
    const listHasIcons = shownGroup?.models.some((model) => model.icon != null) ?? false;
    const select = (group, model, level) => {
        const reasoningLevel = supportedReasoningLevel(capabilityOf(model), level ?? shownLevel);
        onSelect({
            modelId: model.id,
            ...(reasoningLevel ? { reasoningLevel } : {}),
            ...(grouped ? { groupId: group.id } : {}),
        });
    };
    return (_jsxs("div", { "data-slot": "model-picker-panel", className: "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4", children: [locked && shownGroup ? (_jsx(PanelSection, { title: labels.group, children: () => (_jsxs("div", { "data-slot": "model-picker-locked-group", className: "flex flex-col gap-1", children: [_jsxs("div", { className: "flex min-w-0 items-center gap-2 text-sm font-medium", children: [shownGroup.icon != null ? _jsx(ModelIcon, { icon: shownGroup.icon }) : null, _jsx("span", { className: "truncate", children: shownGroup.label }), _jsx(Lock, { "aria-hidden": "true", className: "size-3.5 shrink-0 text-muted-foreground" })] }), lockReason != null ? (_jsx("p", { "data-slot": "model-picker-lock-reason", className: "text-xs text-pretty text-muted-foreground", children: lockReason })) : null] })) })) : grouped && groups.length > 1 ? (_jsx(PanelSection, { title: labels.group, children: (labelId) => (_jsxs(_Fragment, { children: [_jsx(ToggleGroup, { "aria-labelledby": labelId, variant: "outline", size: "sm", spacing: 0, className: "w-full", disabled: busy, value: shownGroup ? [shownGroup.id] : [], onValueChange: (next) => {
                                const group = groups.find((candidate) => candidate.id === next[0]);
                                const model = group ? preferredModel(group) : undefined;
                                if (group && model && group.id !== shownGroup?.id)
                                    select(group, model);
                            }, children: groups.map((group) => (_jsxs(ToggleGroupItem, { value: group.id, disabled: group.disabled || !preferredModel(group), className: "min-w-0 flex-auto", children: [group.icon != null ? _jsx(ModelIcon, { icon: group.icon }) : null, _jsx("span", { className: "truncate", children: group.label })] }, group.id))) }), unavailable.map((group) => group.disabledReason ? (_jsxs("p", { className: "text-xs text-pretty text-muted-foreground", children: [_jsxs("span", { className: "font-medium", children: [group.label, ":"] }), " ", group.disabledReason] }, group.id)) : null)] })) })) : null, shownGroup && !shownGroup.disabled ? (_jsx(PanelSection, { title: labels.model, children: (labelId) => (_jsx(RadioGroup, { "aria-labelledby": labelId, className: "gap-0.5", disabled: busy, value: shownModel?.id ?? null, onValueChange: (next) => {
                        const model = shownGroup.models.find((candidate) => candidate.id === next);
                        if (model && model.id !== shownModel?.id)
                            select(shownGroup, model);
                    }, children: shownGroup.models.map((model) => {
                        const canChoose = selectable(shownGroup, model);
                        const isPending = pendingSelection?.modelId === model.id &&
                            (!grouped || pendingSelection.groupId === shownGroup.id);
                        const isDefault = model.id === shownGroup.defaultValue;
                        return (_jsxs(Item, { size: "xs", render: _jsx("label", {}), className: "cursor-pointer flex-nowrap has-data-checked:bg-toggle-active has-data-disabled:cursor-default has-data-disabled:opacity-50 has-focus-visible:border-ring has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50", children: [_jsx(ItemMedia, { children: _jsx(RadioGroupItem, { value: model.id, disabled: !canChoose, className: "focus-visible:ring-0" }) }), listHasIcons ? (_jsx(ItemMedia, { children: _jsx(ModelIcon, { icon: model.icon }) })) : null, _jsxs(ItemContent, { className: "min-w-0", children: [_jsx(ItemTitle, { className: "w-full", children: _jsx("span", { className: "truncate", children: model.displayName }) }), !canChoose && model.disabledReason ? (_jsx(ItemDescription, { className: "text-pretty", children: model.disabledReason })) : model.id !== model.displayName ? (_jsx(ItemDescription, { className: "truncate font-mono", children: model.id })) : null] }), isPending ? (_jsx(ItemActions, { children: _jsx(Spinner, { "aria-label": `Applying ${model.displayName}` }) })) : isDefault ? (_jsx(ItemActions, { children: _jsx("span", { className: "text-xs text-muted-foreground", children: labels.default }) })) : null] }, model.id));
                    }) })) })) : null, shownGroup && shownModel && shownCapability?.mode === "selectable" ? (_jsx(PanelSection, { title: labels.reasoning, children: (labelId) => (_jsx(ToggleGroup, { "aria-labelledby": labelId, variant: "outline", size: "sm", spacing: 0, className: "w-full", disabled: busy || !selectable(shownGroup, shownModel), value: shownLevel ? [shownLevel] : [], onValueChange: (next) => {
                        const level = shownCapability.levels.find((candidate) => candidate === next[0]);
                        if (level && level !== shownLevel)
                            select(shownGroup, shownModel, level);
                    }, children: shownCapability.levels.map((level) => (_jsx(ToggleGroupItem, { value: level, className: "min-w-0 flex-auto px-1.5", children: _jsx("span", { className: "truncate", children: labels.levels[level] }) }, level))) })) })) : null] }));
}
