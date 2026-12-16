import * as React from "react";
/** Reasoning effort levels, in canonical order from least to most effort. */
export type ReasoningLevel = "off" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";
/**
 * How a model exposes reasoning effort: not at all, at a fixed level, or as a list of levels the
 * user may choose from (`levels` must include `defaultLevel`).
 */
export type ModelReasoningCapability = {
    mode: "none";
} | {
    mode: "fixed";
} | {
    mode: "selectable";
    levels: readonly ReasoningLevel[];
    defaultLevel: ReasoningLevel;
};
export type ModelPickerOption = {
    id: string;
    displayName: string;
    /**
     * Shown before the name in the list and in the trigger, e.g. `<VendorIcon vendor="openai" />`.
     * In a list where some models have one, the others keep an empty slot so the names line up.
     */
    icon?: React.ReactNode;
    /** The model is listed but can't be chosen. */
    disabled?: boolean;
    /** Why it can't be chosen; shown under its name instead of the id. */
    disabledReason?: string;
    /**
     * Its reasoning capability, instead of the `capabilities` entry with its id. Needed when the
     * same model id is offered by two groups with different levels.
     */
    reasoning?: ModelReasoningCapability;
};
/** A labelled set of models, e.g. the models of one agent harness. */
export type ModelPickerGroup = {
    id: string;
    label: string;
    /** Shown before the label, and in the trigger when the chosen model has no icon of its own. */
    icon?: React.ReactNode;
    models: readonly ModelPickerOption[];
    /** The group's default model, marked "Default". */
    defaultValue?: string;
    /**
     * The model chosen when the user switches to this group in the drawer layout, e.g. the one last
     * used with it. Defaults to `defaultValue`, then the first model that can be chosen.
     */
    preferredValue?: string;
    /** The group is listed but none of its models can be chosen. */
    disabled?: boolean;
    /** Why the group can't be chosen, e.g. "Not set up on this server. Ask an admin." */
    disabledReason?: string;
};
/**
 * The capability record the picker needs for each model. Richer records (for example ones that
 * also carry `contextWindow` or input limits) can be passed as they are.
 */
export type ModelPickerCapability = {
    modelId: string;
    reasoning: ModelReasoningCapability;
};
/**
 * What the picker reports when the user chooses a model and, optionally, a reasoning level.
 * `groupId` is set when the picker has `groups`.
 */
export type ModelPickerSelection = {
    modelId: string;
    reasoningLevel?: ReasoningLevel;
    groupId?: string;
};
/** The picker's user-facing strings. */
export type ModelPickerLabels = {
    /** The drawer's title, and the start of the trigger's accessible name ("Model: Opus · High"). */
    title: string;
    /** The drawer's description, for screen readers. */
    description: string;
    /** The heading of the groups in the drawer, e.g. "Harness". */
    group: string;
    /** The heading of the model list in the drawer. */
    model: string;
    /** The heading of the reasoning levels in the drawer. */
    reasoning: string;
    /** The button that closes the drawer. */
    done: string;
    /** The search field's placeholder in the popover. */
    search: string;
    /** The heading of the ungrouped model list in the popover. */
    list: string;
    /** Shown when the search matches nothing. */
    empty: string;
    /** Marks a default model or level. */
    default: string;
    /** The trigger's level for a model with a fixed reasoning level. */
    fixed: string;
    /** The trigger's label when there is no model. */
    placeholder: string;
    /**
     * The names of the reasoning levels, in the trigger, the popover's submenus and the drawer.
     * Each level falls back on its own, so a partial record is fine.
     */
    levels?: Partial<Record<ReasoningLevel, string>>;
};
/** The English names of the reasoning levels. */
export declare const defaultReasoningLevelLabels: Readonly<Record<ReasoningLevel, string>>;
export type ModelPickerProps = {
    /** The models, as one list. Ignored when `groups` is given. */
    models?: readonly ModelPickerOption[];
    /** The models in labelled groups (e.g. per harness), instead of `models`. */
    groups?: readonly ModelPickerGroup[];
    value?: string;
    /** With `groups`: the id of the group `value` belongs to. Defaults to the first group listing it. */
    group?: string;
    defaultValue?: string;
    /** One record per model, unless every model carries its own `reasoning`. */
    capabilities?: readonly ModelPickerCapability[];
    reasoningLevel?: ReasoningLevel;
    disabled?: boolean;
    variant?: "outline" | "ghost";
    size?: "default" | "xs";
    className?: string;
    /** Which edge of the trigger the menu lines up with; "end" keeps it inside a right-hand toolbar. */
    align?: "start" | "end";
    /**
     * Opens the picker each time the value changes, for the /model command. It also opens when
     * there is only one choice (the trigger is disabled then), to show what is in use.
     */
    openRequest?: number;
    /**
     * Shown at the start of the trigger, before the model's icon: the mark of a harness that is
     * fixed for this chat, for example. It replaces the group's icon that otherwise stands in for
     * a model without one. Decoration next to the label: the trigger's accessible name always
     * names the group.
     */
    triggerPrefix?: React.ReactNode;
    /**
     * `popover`: a searchable menu with each model's reasoning levels in a submenu beside it.
     * `drawer`: a bottom drawer with the models as radio rows and the levels as a toggle group below.
     * `auto` (default): the drawer on phones (below 768px, `useIsMobile`), the popover elsewhere.
     */
    layout?: "auto" | "popover" | "drawer";
    /** Name the group in the trigger ("Claude Code · Opus · High"). Default: when there are several groups. */
    showGroupInTrigger?: boolean;
    /**
     * With `groups`: the group in use can't change (a chat keeps the harness it started with).
     * Only its models are offered and the other groups are not listed; the group's header in the
     * list and the drawer has a lock. The trigger names the group only in its accessible name
     * unless `showGroupInTrigger`, so pair it with the group's mark as `triggerPrefix`.
     */
    groupLocked?: boolean;
    /**
     * Why the locked group can't change, e.g. "A chat keeps the harness it started with." Shown
     * with the group's name in a tooltip on the trigger (which stays focusable and hoverable while
     * it is disabled), under the group's header in the list and the drawer, and given to screen
     * readers as the trigger's description.
     */
    groupLockedReason?: React.ReactNode;
    /**
     * The user-facing strings: these win over `StringsProvider`'s `modelPicker`, which wins over
     * the English defaults.
     */
    labels?: Partial<ModelPickerLabels>;
    onSelectionChange(selection: ModelPickerSelection): Promise<void>;
};
export declare function ModelPicker({ models, groups: groupsProp, value, group: groupValue, defaultValue, capabilities, reasoningLevel, disabled, variant, size, className, align, openRequest, triggerPrefix, layout, showGroupInTrigger, groupLocked, groupLockedReason, labels: labelsProp, onSelectionChange, }: ModelPickerProps): React.JSX.Element;
