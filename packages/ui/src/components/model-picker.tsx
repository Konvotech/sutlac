"use client";

import * as React from "react";
import { Check01 as Check, ChevronDown, Lock01 as Lock } from "@konvotech/sutlac-icons";
import { useIsMobile } from "../hooks/use-mobile.js";
import { Button } from "./button.js";
import { Command, CommandInput } from "./command.js";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer.js";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "./item.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { RadioGroup, RadioGroupItem } from "./radio-group.js";
import { Spinner } from "./spinner.js";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip.js";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";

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
export type ModelPickerCapability = { modelId: string; reasoning: ModelReasoningCapability };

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

/** The labels with every level named, as the picker uses them. */
type ResolvedModelPickerLabels = Omit<ModelPickerLabels, "levels"> & {
  levels: Record<ReasoningLevel, string>;
};

/** The English names of the reasoning levels. */
export const defaultReasoningLevelLabels: Readonly<Record<ReasoningLevel, string>> = {
  off: "Off",
  minimal: "Minimal",
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra high",
  max: "Max",
};

const DEFAULT_LABELS: Omit<ModelPickerLabels, "levels"> = {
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

/** An implicit group for the flat `models` list: it has no header and reports no `groupId`. */
const FLAT_GROUP_ID = "";

function supportedReasoningLevel(
  capability: ModelReasoningCapability | undefined,
  level: ReasoningLevel | undefined,
): ReasoningLevel | undefined {
  if (capability?.mode !== "selectable") return undefined;
  return level && capability.levels.includes(level) ? level : capability.defaultLevel;
}

const selectable = (group: ModelPickerGroup, model: ModelPickerOption) =>
  !group.disabled && !model.disabled;

/** The model a group starts with when the user switches to it. */
function preferredModel(group: ModelPickerGroup): ModelPickerOption | undefined {
  const usable = group.models.filter((model) => selectable(group, model));
  return (
    usable.find((model) => model.id === group.preferredValue) ??
    usable.find((model) => model.id === group.defaultValue) ??
    usable[0]
  );
}

/** A brand icon or other mark in a fixed square, so the names next to it line up. */
function ModelIcon({ icon, small = false }: { icon: React.ReactNode; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-slot="model-picker-icon"
      className={cn(
        "flex shrink-0 items-center justify-center *:max-h-full *:max-w-full [&_svg]:size-full!",
        small ? "size-3.5" : "size-4",
      )}
    >
      {icon}
    </span>
  );
}

function rowKey(groupId: string, modelId: string) {
  return `${groupId}\u0000${modelId}`;
}

export function ModelPicker({
  models,
  groups: groupsProp,
  value,
  group: groupValue,
  defaultValue,
  capabilities = [],
  reasoningLevel,
  disabled = false,
  variant = "outline",
  size = "default",
  className,
  align = "start",
  openRequest = 0,
  triggerPrefix,
  layout = "auto",
  showGroupInTrigger,
  groupLocked = false,
  groupLockedReason,
  labels: labelsProp,
  onSelectionChange,
}: ModelPickerProps) {
  const strings = useStrings();
  const labels: ResolvedModelPickerLabels = {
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
  const groups = React.useMemo<readonly ModelPickerGroup[]>(
    () =>
      groupsProp ?? [
        {
          id: FLAT_GROUP_ID,
          label: "",
          models: models ?? [],
          ...(defaultValue !== undefined ? { defaultValue } : {}),
        },
      ],
    [groupsProp, models, defaultValue],
  );
  const capabilityByModel = React.useMemo(
    () => new Map(capabilities.map((capability) => [capability.modelId, capability.reasoning])),
    [capabilities],
  );
  const capabilityOf = (model: ModelPickerOption) => {
    const capability = model.reasoning ?? capabilityByModel.get(model.id);
    if (!capability) throw new Error(`Missing capability for allowed model ${model.id}.`);
    return capability;
  };

  const isMobile = useIsMobile();
  const useDrawer = layout === "drawer" || (layout === "auto" && isMobile);

  // The group and model in use: `value` where it is offered, else the default, else the first.
  const appliedGroup =
    groups.find((group) => grouped && group.id === groupValue) ??
    groups.find((group) => value !== undefined && group.models.some((m) => m.id === value)) ??
    groups.find((group) => !group.disabled) ??
    groups[0];
  const groupModels = appliedGroup?.models ?? [];
  const appliedModel =
    groupModels.find((model) => model.id === value) ??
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
  const [openSubmenuId, setOpenSubmenuId] = React.useState<string>();
  const [query, setQuery] = React.useState("");
  const [pendingSelection, setPendingSelection] = React.useState<ModelPickerSelection>();
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const modelLabel = appliedModel?.displayName ?? appliedModelId ?? labels.placeholder;
  const appliedLevelLabel = appliedReasoningLevel
    ? labels.levels[appliedReasoningLevel]
    : appliedCapability?.mode === "fixed"
      ? labels.fixed
      : undefined;
  const namesGroup =
    grouped && appliedGroup !== undefined && (showGroupInTrigger ?? offeredGroups.length > 1);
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
  const triggerIcon =
    appliedModel?.icon ?? (grouped && triggerPrefix == null ? appliedGroup?.icon : undefined);
  const choosableModels = offeredGroups.reduce(
    (count, group) => count + group.models.filter((model) => selectable(group, model)).length,
    0,
  );
  const hasMultipleChoices =
    choosableModels > 1 ||
    (appliedCapability?.mode === "selectable" && appliedCapability.levels.length > 1);
  const listHasIcons = offeredGroups.some((group) =>
    group.models.some((model) => model.icon != null),
  );

  React.useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  React.useEffect(() => {
    if (openRequest > 0 && !disabled) setOpen(true);
    // Only a new request opens the picker; later choice changes must not reopen it.
  }, [openRequest]);

  const withGroup = (selection: ModelPickerSelection, groupId: string): ModelPickerSelection =>
    grouped ? { ...selection, groupId } : selection;

  const apply = async (selection: ModelPickerSelection, { close = true } = {}) => {
    if (pendingSelection) return;
    setPendingSelection(selection);
    try {
      await onSelectionChange(selection);
      if (close) {
        setOpen(false);
        setOpenSubmenuId(undefined);
      }
    } catch {
      // The parent reports the error. Keep the menu open so the selection can be retried.
    } finally {
      setPendingSelection(undefined);
    }
  };

  const onOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && pendingSelection) return;
    setOpen(nextOpen);
    if (!nextOpen) {
      setQuery("");
      setOpenSubmenuId(undefined);
    }
  };

  const trigger = (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={cn("min-w-0 gap-2 overflow-hidden justify-between", className)}
      disabled={disabled || !hasMultipleChoices}
      // A disabled trigger still shows why the group is locked: it keeps focus and hover.
      focusableWhenDisabled={lockReason !== undefined}
      aria-label={`${labels.title}: ${accessibleLabel}`}
      aria-describedby={lockReason !== undefined ? lockReasonId : undefined}
      data-group-locked={locked ? "" : undefined}
      onClick={() => setOpen(true)}
    />
  );
  const triggerContent = (
    <>
      {lockReason !== undefined ? (
        <span id={lockReasonId} className="sr-only">
          {lockReason}
        </span>
      ) : null}
      {triggerPrefix != null ? (
        <span
          data-slot="model-picker-prefix"
          className="flex shrink-0 items-center gap-1.5 [&_svg:not([class*='size-'])]:size-4"
        >
          {triggerPrefix}
        </span>
      ) : null}
      {triggerIcon != null ? <ModelIcon icon={triggerIcon} small={size === "xs"} /> : null}
      <span className="min-w-0 flex-1 truncate text-left">{label}</span>
      <ChevronDown aria-hidden="true" data-icon="inline-end" />
    </>
  );
  /** The trigger, wrapped in the locked group's tooltip when there is a reason. */
  const withLockTooltip = (node: React.ReactElement) =>
    lockReason !== undefined && appliedGroup ? (
      <Tooltip disabled={open}>
        <TooltipTrigger render={node}>{triggerContent}</TooltipTrigger>
        <TooltipContent
          data-model-picker-lock=""
          className="max-w-72 flex-col items-start gap-0.5 text-pretty"
        >
          {appliedGroup.label ? <span className="font-medium">{appliedGroup.label}</span> : null}
          <span>{lockReason}</span>
        </TooltipContent>
      </Tooltip>
    ) : (
      React.cloneElement(node, undefined, triggerContent)
    );

  if (useDrawer) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
        {withLockTooltip(<DrawerTrigger render={trigger} />)}
        <DrawerContent aria-busy={pendingSelection ? true : undefined}>
          <DrawerHeader className="text-left group-data-[swipe-axis=y]/drawer-popup:text-left">
            <DrawerTitle>{labels.title}</DrawerTitle>
            <DrawerDescription className="sr-only">{labels.description}</DrawerDescription>
          </DrawerHeader>
          <ModelPickerPanel
            grouped={grouped}
            groups={offeredGroups}
            locked={locked}
            lockReason={lockReason}
            appliedGroup={appliedGroup}
            appliedModel={appliedModel}
            appliedReasoningLevel={appliedReasoningLevel}
            pendingSelection={pendingSelection}
            labels={labels}
            capabilityOf={capabilityOf}
            onSelect={(selection) => void apply(selection, { close: false })}
          />
          <DrawerFooter>
            <Button type="button" onClick={() => onOpenChange(false)}>
              {pendingSelection ? <Spinner data-icon="inline-start" /> : null}
              {labels.done}
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  }

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matches = (model: ModelPickerOption) =>
    !normalizedQuery ||
    `${model.displayName} ${model.id}`.toLocaleLowerCase().includes(normalizedQuery);
  const filteredGroups = offeredGroups
    .map((group) => ({ group, models: group.models.filter(matches) }))
    .filter(
      ({ group, models }) => models.length > 0 || (grouped && group.disabled && !normalizedQuery),
    );

  const renderRow = (group: ModelPickerGroup, model: ModelPickerOption) => {
    const capability = capabilityOf(model);
    const key = rowKey(group.id, model.id);
    const isApplied = group.id === appliedGroup?.id && model.id === appliedModelId;
    const isPending =
      pendingSelection?.modelId === model.id && (!grouped || pendingSelection.groupId === group.id);
    const canChoose = selectable(group, model);
    const isDefault = model.id === (group.defaultValue ?? defaultValue);
    const row = (
      <>
        {listHasIcons ? <ModelIcon icon={model.icon} /> : null}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-xs font-medium">{model.displayName}</span>
          <span className="truncate text-[11px] text-muted-foreground">
            {!canChoose && model.disabledReason ? (
              model.disabledReason
            ) : (
              <>
                {model.id}
                {isDefault ? ` · ${labels.default}` : ""}
              </>
            )}
          </span>
        </span>
        {isPending ? (
          <Spinner aria-label={`Applying ${model.displayName}`} className="size-3.5" />
        ) : isApplied ? (
          <Check aria-hidden="true" className="ml-auto size-3.5 shrink-0" />
        ) : null}
      </>
    );
    const rowClassName =
      "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left outline-hidden focus:bg-accent disabled:opacity-50";

    if (capability.mode !== "selectable" || !canChoose)
      return (
        <button
          type="button"
          role="menuitem"
          key={key}
          aria-label={`${model.displayName} ${model.id}`}
          data-checked={isApplied}
          disabled={Boolean(pendingSelection) || !canChoose}
          aria-disabled={Boolean(pendingSelection) || !canChoose}
          title={!canChoose ? model.disabledReason : undefined}
          className={rowClassName}
          onClick={() => void apply(withGroup({ modelId: model.id }, group.id))}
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
        key={key}
        open={openSubmenuId === key}
        onOpenChange={(nextOpen) =>
          setOpenSubmenuId((current) => (nextOpen ? key : current === key ? undefined : current))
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
              className={rowClassName}
              onClick={() => setOpenSubmenuId(key)}
              onFocus={() => setOpenSubmenuId(key)}
              onMouseEnter={() => setOpenSubmenuId(key)}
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
                  void apply(withGroup({ modelId: model.id, reasoningLevel: level }, group.id))
                }
              >
                <span className="flex-1">
                  {labels.levels[level]}
                  {/* The space stays outside the muted span so the accessible name
                      reads "Low · Default", not "Low· Default". */}
                  {level === capability.defaultLevel ? (
                    <>
                      {" "}
                      <span className="text-muted-foreground">· {labels.default}</span>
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
  };

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      {withLockTooltip(<PopoverTrigger render={trigger} />)}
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
            placeholder={labels.search}
            aria-label={labels.search.replace(/…$/, "")}
            className="text-xs"
          />
          <div
            data-slot="model-picker-list"
            className="no-scrollbar max-h-72 overflow-x-hidden overflow-y-auto overscroll-contain py-0.5"
          >
            {filteredGroups.length === 0 ? (
              <div className="py-6 text-center text-xs text-muted-foreground">{labels.empty}</div>
            ) : (
              <div role="menu" aria-label={labels.list}>
                {grouped ? (
                  filteredGroups.map(({ group, models: groupModels }) => (
                    <ModelPickerGroupSection
                      key={group.id}
                      group={group}
                      locked={locked}
                      lockReason={lockReason}
                    >
                      {group.disabled ? null : groupModels.map((model) => renderRow(group, model))}
                    </ModelPickerGroupSection>
                  ))
                ) : (
                  <>
                    <div className="px-2 py-1 text-[11px] font-medium text-muted-foreground">
                      {labels.list}
                    </div>
                    {filteredGroups[0]!.models.map((model) => renderRow(groups[0]!, model))}
                  </>
                )}
              </div>
            )}
          </div>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function ModelPickerGroupSection({
  group,
  locked = false,
  lockReason,
  children,
}: {
  group: ModelPickerGroup;
  /** The group in use can't change: a lock after its label, and `lockReason` under it. */
  locked?: boolean;
  lockReason?: React.ReactNode;
  children: React.ReactNode;
}) {
  const id = React.useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      data-slot="model-picker-group"
      data-disabled={group.disabled ? "" : undefined}
      data-locked={locked ? "" : undefined}
      className="not-first:mt-1 not-first:border-t not-first:pt-1"
    >
      <div
        id={id}
        className={cn(
          "flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium text-muted-foreground",
          group.disabled && "opacity-50",
        )}
      >
        {group.icon != null ? <ModelIcon icon={group.icon} small /> : null}
        <span className="truncate">{group.label}</span>
        {locked ? <Lock aria-hidden="true" className="size-3 shrink-0" /> : null}
      </div>
      {group.disabled && group.disabledReason ? (
        <p className="px-2 pb-1.5 text-[11px] text-pretty text-muted-foreground">
          {group.disabledReason}
        </p>
      ) : locked && lockReason != null ? (
        <p
          data-slot="model-picker-lock-reason"
          className="px-2 pb-1.5 text-[11px] text-pretty text-muted-foreground"
        >
          {lockReason}
        </p>
      ) : null}
      {children}
    </div>
  );
}

function PanelSection({
  title,
  children,
}: {
  title: string;
  children: (labelId: string) => React.ReactNode;
}) {
  const id = React.useId();
  return (
    <section className="flex min-w-0 flex-col gap-2" aria-labelledby={id}>
      <h3 id={id} className="text-xs font-medium text-muted-foreground">
        {title}
      </h3>
      {children(id)}
    </section>
  );
}

/** The drawer layout's body: groups and reasoning levels as toggle groups, models as radio rows. */
function ModelPickerPanel({
  grouped,
  groups,
  locked,
  lockReason,
  appliedGroup,
  appliedModel,
  appliedReasoningLevel,
  pendingSelection,
  labels,
  capabilityOf,
  onSelect,
}: {
  grouped: boolean;
  groups: readonly ModelPickerGroup[];
  /** The applied group can't change: it is shown with a lock, and `lockReason`, not switched. */
  locked: boolean;
  lockReason: React.ReactNode;
  appliedGroup: ModelPickerGroup | undefined;
  appliedModel: ModelPickerOption | undefined;
  appliedReasoningLevel: ReasoningLevel | undefined;
  pendingSelection: ModelPickerSelection | undefined;
  labels: ResolvedModelPickerLabels;
  capabilityOf: (model: ModelPickerOption) => ModelReasoningCapability;
  onSelect: (selection: ModelPickerSelection) => void;
}) {
  // While a change is applied, show it: a refusal brings the applied one back.
  const shownGroup =
    (pendingSelection && grouped
      ? groups.find((group) => group.id === pendingSelection.groupId)
      : undefined) ?? appliedGroup;
  const shownModel =
    (pendingSelection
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

  const select = (group: ModelPickerGroup, model: ModelPickerOption, level?: ReasoningLevel) => {
    const reasoningLevel = supportedReasoningLevel(capabilityOf(model), level ?? shownLevel);
    onSelect({
      modelId: model.id,
      ...(reasoningLevel ? { reasoningLevel } : {}),
      ...(grouped ? { groupId: group.id } : {}),
    });
  };

  return (
    <div
      data-slot="model-picker-panel"
      className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4"
    >
      {locked && shownGroup ? (
        <PanelSection title={labels.group}>
          {() => (
            <div data-slot="model-picker-locked-group" className="flex flex-col gap-1">
              <div className="flex min-w-0 items-center gap-2 text-sm font-medium">
                {shownGroup.icon != null ? <ModelIcon icon={shownGroup.icon} /> : null}
                <span className="truncate">{shownGroup.label}</span>
                <Lock aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
              </div>
              {lockReason != null ? (
                <p
                  data-slot="model-picker-lock-reason"
                  className="text-xs text-pretty text-muted-foreground"
                >
                  {lockReason}
                </p>
              ) : null}
            </div>
          )}
        </PanelSection>
      ) : grouped && groups.length > 1 ? (
        <PanelSection title={labels.group}>
          {(labelId) => (
            <>
              <ToggleGroup
                aria-labelledby={labelId}
                variant="outline"
                size="sm"
                spacing={0}
                className="w-full"
                disabled={busy}
                value={shownGroup ? [shownGroup.id] : []}
                onValueChange={(next) => {
                  const group = groups.find((candidate) => candidate.id === next[0]);
                  const model = group ? preferredModel(group) : undefined;
                  if (group && model && group.id !== shownGroup?.id) select(group, model);
                }}
              >
                {groups.map((group) => (
                  <ToggleGroupItem
                    key={group.id}
                    value={group.id}
                    disabled={group.disabled || !preferredModel(group)}
                    className="min-w-0 flex-auto"
                  >
                    {group.icon != null ? <ModelIcon icon={group.icon} /> : null}
                    <span className="truncate">{group.label}</span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              {unavailable.map((group) =>
                group.disabledReason ? (
                  <p key={group.id} className="text-xs text-pretty text-muted-foreground">
                    <span className="font-medium">{group.label}:</span> {group.disabledReason}
                  </p>
                ) : null,
              )}
            </>
          )}
        </PanelSection>
      ) : null}

      {shownGroup && !shownGroup.disabled ? (
        <PanelSection title={labels.model}>
          {(labelId) => (
            <RadioGroup
              aria-labelledby={labelId}
              className="gap-0.5"
              disabled={busy}
              value={shownModel?.id ?? null}
              onValueChange={(next) => {
                const model = shownGroup.models.find((candidate) => candidate.id === next);
                if (model && model.id !== shownModel?.id) select(shownGroup, model);
              }}
            >
              {shownGroup.models.map((model) => {
                const canChoose = selectable(shownGroup, model);
                const isPending =
                  pendingSelection?.modelId === model.id &&
                  (!grouped || pendingSelection.groupId === shownGroup.id);
                const isDefault = model.id === shownGroup.defaultValue;
                return (
                  <Item
                    key={model.id}
                    size="xs"
                    render={<label />}
                    className="cursor-pointer flex-nowrap has-data-checked:bg-toggle-active has-data-disabled:cursor-default has-data-disabled:opacity-50 has-focus-visible:border-ring has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                  >
                    <ItemMedia>
                      <RadioGroupItem
                        value={model.id}
                        disabled={!canChoose}
                        className="focus-visible:ring-0"
                      />
                    </ItemMedia>
                    {listHasIcons ? (
                      <ItemMedia>
                        <ModelIcon icon={model.icon} />
                      </ItemMedia>
                    ) : null}
                    <ItemContent className="min-w-0">
                      <ItemTitle className="w-full">
                        <span className="truncate">{model.displayName}</span>
                      </ItemTitle>
                      {!canChoose && model.disabledReason ? (
                        <ItemDescription className="text-pretty">
                          {model.disabledReason}
                        </ItemDescription>
                      ) : model.id !== model.displayName ? (
                        <ItemDescription className="truncate font-mono">{model.id}</ItemDescription>
                      ) : null}
                    </ItemContent>
                    {isPending ? (
                      <ItemActions>
                        <Spinner aria-label={`Applying ${model.displayName}`} />
                      </ItemActions>
                    ) : isDefault ? (
                      <ItemActions>
                        <span className="text-xs text-muted-foreground">{labels.default}</span>
                      </ItemActions>
                    ) : null}
                  </Item>
                );
              })}
            </RadioGroup>
          )}
        </PanelSection>
      ) : null}

      {shownGroup && shownModel && shownCapability?.mode === "selectable" ? (
        <PanelSection title={labels.reasoning}>
          {(labelId) => (
            <ToggleGroup
              aria-labelledby={labelId}
              variant="outline"
              size="sm"
              spacing={0}
              className="w-full"
              disabled={busy || !selectable(shownGroup, shownModel)}
              value={shownLevel ? [shownLevel] : []}
              onValueChange={(next) => {
                const level = shownCapability.levels.find((candidate) => candidate === next[0]);
                if (level && level !== shownLevel) select(shownGroup, shownModel, level);
              }}
            >
              {shownCapability.levels.map((level) => (
                <ToggleGroupItem key={level} value={level} className="min-w-0 flex-auto px-1.5">
                  <span className="truncate">{labels.levels[level]}</span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
        </PanelSection>
      ) : null}
    </div>
  );
}
