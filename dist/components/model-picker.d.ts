import * as React from "react";
export type ModelPickerOption = {
    id: string;
    displayName: string;
};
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
/**
 * The capability record the picker needs for each model. Richer records (for example ones that
 * also carry `contextWindow` or input limits) can be passed as they are.
 */
export type ModelPickerCapability = {
    modelId: string;
    reasoning: ModelReasoningCapability;
};
/** What the picker reports when the user chooses a model and, optionally, a reasoning level. */
export type ModelPickerSelection = {
    modelId: string;
    reasoningLevel?: ReasoningLevel;
};
export type ModelPickerProps = {
    models: readonly ModelPickerOption[];
    value?: string;
    defaultValue?: string;
    capabilities: readonly ModelPickerCapability[];
    reasoningLevel?: ReasoningLevel;
    disabled?: boolean;
    variant?: "outline" | "ghost";
    size?: "default" | "xs";
    className?: string;
    /** Which edge of the trigger the menu lines up with; "end" keeps it inside a right-hand toolbar. */
    align?: "start" | "end";
    /** Opens the picker each time the value changes, for the /model command. */
    openRequest?: number;
    onSelectionChange(selection: ModelPickerSelection): Promise<void>;
};
export declare function ModelPicker({ models, value, defaultValue, capabilities, reasoningLevel, disabled, variant, size, className, align, openRequest, onSelectionChange, }: ModelPickerProps): React.JSX.Element;
