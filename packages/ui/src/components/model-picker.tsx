"use client";

import * as React from "react";
import { Check01 as Check, ChevronDown } from "@konvotech/sutlac-icons";
import { Button } from "./button.js";
import { Command, CommandInput } from "./command.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { Spinner } from "./spinner.js";
import { cn } from "../lib/utils.js";

export type ModelPickerOption = { id: string; displayName: string };

/** Reasoning effort levels, in canonical order from least to most effort. */
export type ReasoningLevel = "off" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";

/**
 * How a model exposes reasoning effort: not at all, at a fixed level, or as a list of levels the
 * user may choose from (`levels` must include `defaultLevel`).
 */
export type ModelReasoningCapability =
  | { mode: "none" }
  | { mode: "fixed" }
  | { mode: "selectable"; levels: readonly ReasoningLevel[]; defaultLevel: ReasoningLevel };

/**
 * The capability record the picker needs for each model. Richer records (for example ones that
 * also carry `contextWindow` or input limits) can be passed as they are.
 */
export type ModelPickerCapability = { modelId: string; reasoning: ModelReasoningCapability };

/** What the picker reports when the user chooses a model and, optionally, a reasoning level. */
export type ModelPickerSelection = { modelId: string; reasoningLevel?: ReasoningLevel };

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

const REASONING_LEVEL_LABELS: Record<ReasoningLevel, string> = {
  off: "Off",
  minimal: "Minimal",
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra high",
  max: "Max",
};

function supportedReasoningLevel(
  capability: ModelReasoningCapability | undefined,
  level: ReasoningLevel | undefined,
): ReasoningLevel | undefined {
  if (capability?.mode !== "selectable") return undefined;
  return level && capability.levels.includes(level) ? level : capability.defaultLevel;
}

export function ModelPicker({
  models,
  value,
  defaultValue,
  capabilities,
  reasoningLevel,
  disabled = false,
  variant = "outline",
  size = "default",
  className,
  align = "start",
  openRequest = 0,
  onSelectionChange,
}: ModelPickerProps) {
  const capabilityByModel = React.useMemo(
    () => new Map(capabilities.map((capability) => [capability.modelId, capability.reasoning])),
    [capabilities],
  );
  const appliedModelId =
    (value && models.some((model) => model.id === value) ? value : undefined) ??
    (defaultValue && models.some((model) => model.id === defaultValue)
      ? defaultValue
      : undefined) ??
    models[0]?.id;
  const appliedCapability = appliedModelId ? capabilityByModel.get(appliedModelId) : undefined;
  if (appliedModelId && !appliedCapability)
    throw new Error(`Missing capability for allowed model ${appliedModelId}.`);

  const appliedReasoningLevel = supportedReasoningLevel(appliedCapability, reasoningLevel);
  const [open, setOpen] = React.useState(false);
  const [openSubmenuId, setOpenSubmenuId] = React.useState<string>();
  const [query, setQuery] = React.useState("");
  const [pendingSelection, setPendingSelection] = React.useState<ModelPickerSelection>();
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const selected = models.find((model) => model.id === appliedModelId);
  const modelLabel = selected?.displayName ?? appliedModelId ?? "Select model";
  const appliedLevelLabel = appliedReasoningLevel
    ? REASONING_LEVEL_LABELS[appliedReasoningLevel]
    : appliedCapability?.mode === "fixed"
      ? "Fixed"
      : undefined;
  const label = appliedLevelLabel ? `${modelLabel} · ${appliedLevelLabel}` : modelLabel;
  const hasMultipleChoices =
    models.length > 1 ||
    (appliedCapability?.mode === "selectable" && appliedCapability.levels.length > 1);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredModels = normalizedQuery
    ? models.filter((model) =>
        `${model.displayName} ${model.id}`.toLocaleLowerCase().includes(normalizedQuery),
      )
    : models;

  React.useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  React.useEffect(() => {
    if (openRequest > 0 && !disabled && hasMultipleChoices) setOpen(true);
    // Only a new request opens the picker; later choice changes must not reopen it.
  }, [openRequest]);

  const apply = async (selection: ModelPickerSelection) => {
    if (pendingSelection) return;
    setPendingSelection(selection);
    try {
      await onSelectionChange(selection);
      setOpen(false);
      setOpenSubmenuId(undefined);
    } catch {
      // The parent reports the error. Keep the menu open so the selection can be retried.
    } finally {
      setPendingSelection(undefined);
    }
  };

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && pendingSelection) return;
        setOpen(nextOpen);
        if (!nextOpen) {
          setQuery("");
          setOpenSubmenuId(undefined);
        }
      }}
    >
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant={variant}
            size={size}
            className={cn("min-w-0 gap-2 overflow-hidden justify-between", className)}
            disabled={disabled || !hasMultipleChoices}
            aria-label={`Model: ${label}`}
            onClick={() => setOpen(true)}
          />
        }
      >
        <span className="min-w-0 flex-1 truncate text-left">{label}</span>
        <ChevronDown aria-hidden="true" data-icon="inline-end" />
      </PopoverTrigger>
      <PopoverContent
        initialFocus={searchInputRef}
        align={align}
        side="top"
        className="w-[min(20rem,var(--available-width))] gap-0 p-1"
      >
        <Command shouldFilter={false} className="rounded-md! p-0">
          <CommandInput
            ref={searchInputRef}
            value={query}
            onValueChange={(value) => {
              setQuery(value);
              setOpenSubmenuId(undefined);
            }}
            placeholder="Search allowed models…"
            aria-label="Search allowed models"
            className="text-xs"
          />
          <div className="no-scrollbar max-h-72 overflow-x-hidden overflow-y-auto py-0.5">
            {filteredModels.length === 0 ? (
              <div className="py-6 text-center text-xs text-muted-foreground">
                No allowed models found.
              </div>
            ) : (
              <div role="menu" aria-label="Allowed models">
                <div className="px-2 py-1 text-[11px] font-medium text-muted-foreground">
                  Allowed models
                </div>
                {filteredModels.map((model) => {
                  const capability = capabilityByModel.get(model.id);
                  if (!capability)
                    throw new Error(`Missing capability for allowed model ${model.id}.`);
                  const isApplied = model.id === appliedModelId;
                  const isPending = pendingSelection?.modelId === model.id;
                  const row = (
                    <>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-xs font-medium">{model.displayName}</span>
                        <span className="truncate text-[11px] text-muted-foreground">
                          {model.id}
                          {model.id === defaultValue ? " · Default" : ""}
                        </span>
                      </span>
                      {isPending ? (
                        <Spinner
                          aria-label={`Applying ${model.displayName}`}
                          className="size-3.5"
                        />
                      ) : isApplied ? (
                        <Check aria-hidden="true" className="ml-auto size-3.5 shrink-0" />
                      ) : null}
                    </>
                  );

                  if (capability.mode !== "selectable")
                    return (
                      <button
                        type="button"
                        role="menuitem"
                        key={model.id}
                        aria-label={`${model.displayName} ${model.id}`}
                        data-checked={isApplied}
                        disabled={Boolean(pendingSelection)}
                        aria-disabled={Boolean(pendingSelection)}
                        className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left outline-hidden focus:bg-accent disabled:opacity-50"
                        onClick={() => void apply({ modelId: model.id })}
                      >
                        {row}
                      </button>
                    );

                  const currentLevel = supportedReasoningLevel(
                    capability,
                    isApplied ? reasoningLevel : undefined,
                  );
                  return (
                    <Popover
                      key={model.id}
                      open={openSubmenuId === model.id}
                      onOpenChange={(nextOpen) =>
                        setOpenSubmenuId((current) =>
                          nextOpen ? model.id : current === model.id ? undefined : current,
                        )
                      }
                    >
                      <PopoverTrigger
                        aria-haspopup="menu"
                        render={
                          <button
                            type="button"
                            role="menuitem"
                            aria-label={`${model.displayName} ${model.id}`}
                            data-checked={isApplied}
                            disabled={Boolean(pendingSelection)}
                            aria-disabled={Boolean(pendingSelection)}
                            className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left outline-hidden focus:bg-accent disabled:opacity-50"
                            onClick={() => setOpenSubmenuId(model.id)}
                            onFocus={() => setOpenSubmenuId(model.id)}
                            onMouseEnter={() => setOpenSubmenuId(model.id)}
                          />
                        }
                      >
                        {row}
                        <ChevronDown aria-hidden="true" className="size-3.5 -rotate-90" />
                      </PopoverTrigger>
                      <PopoverContent
                        initialFocus={false}
                        finalFocus={false}
                        side="right"
                        align="start"
                        className="min-w-36 gap-0 p-1"
                      >
                        <div role="menu" aria-label={`${model.displayName} reasoning`}>
                          {capability.levels.map((level) => (
                            <button
                              type="button"
                              role="menuitemradio"
                              key={level}
                              aria-checked={currentLevel === level}
                              disabled={Boolean(pendingSelection)}
                              className="flex w-full items-center gap-3 rounded-sm px-2 py-1 text-left text-xs outline-hidden focus:bg-accent disabled:opacity-50"
                              onClick={() =>
                                void apply({ modelId: model.id, reasoningLevel: level })
                              }
                            >
                              <span className="flex-1">
                                {REASONING_LEVEL_LABELS[level]}
                                {/* The space stays outside the muted span so the accessible name
                                    reads "Low · Default", not "Low· Default". */}
                                {level === capability.defaultLevel ? (
                                  <>
                                    {" "}
                                    <span className="text-muted-foreground">· Default</span>
                                  </>
                                ) : null}
                              </span>
                              {/* The tick marks the level in use, which is not always the default. */}
                              {isApplied && currentLevel === level ? (
                                <Check
                                  aria-hidden="true"
                                  data-reasoning-level-current=""
                                  className="size-3.5 shrink-0"
                                />
                              ) : (
                                <span aria-hidden="true" className="size-3.5 shrink-0" />
                              )}
                            </button>
                          ))}
                        </div>
                      </PopoverContent>
                    </Popover>
                  );
                })}
              </div>
            )}
          </div>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
