import * as React from "react";
import { HarnessIcon, VendorIcon } from "@konvotech/sutlac/components/brand-icon";
import { Button } from "@konvotech/sutlac/components/button";
import { ButtonGroup, ButtonGroupText } from "@konvotech/sutlac/components/button-group";
import {
  ModelPicker,
  type ModelPickerCapability,
  type ModelPickerGroup,
  type ModelPickerSelection,
} from "@konvotech/sutlac/components/model-picker";
import { Row } from "./row.js";

const pickerModels = [
  { id: "fast-1", displayName: "Fast" },
  { id: "smart-2", displayName: "Smart" },
  { id: "fixed-3", displayName: "Fixed" },
];
const pickerCapabilities: ModelPickerCapability[] = [
  { modelId: "fast-1", reasoning: { mode: "none" } },
  {
    modelId: "smart-2",
    reasoning: { mode: "selectable", levels: ["low", "medium", "high"], defaultLevel: "medium" },
  },
  { modelId: "fixed-3", reasoning: { mode: "fixed" } },
];

const efforts = {
  mode: "selectable",
  levels: ["low", "medium", "high", "xhigh", "max"],
  defaultLevel: "high",
} as const;

/** Golem's harnesses: a harness per group, a vendor icon per model, one harness not set up. */
const agentGroups: ModelPickerGroup[] = [
  {
    id: "claude",
    label: "Claude Code",
    icon: <HarnessIcon harness="claude" />,
    defaultValue: "opus",
    models: [
      { id: "opus", displayName: "Opus", reasoning: efforts },
      { id: "sonnet", displayName: "Sonnet", reasoning: efforts },
      { id: "haiku", displayName: "Haiku", reasoning: { mode: "none" } },
    ],
  },
  {
    id: "opencode",
    label: "opencode",
    icon: <HarnessIcon harness="opencode" />,
    defaultValue: "openai/gpt-5",
    models: [
      {
        id: "openai/gpt-5",
        displayName: "GPT-5",
        icon: <VendorIcon vendor="openai" />,
        reasoning: {
          mode: "selectable",
          levels: ["low", "medium", "high"],
          defaultLevel: "medium",
        },
      },
      {
        id: "x-ai/grok-4",
        displayName: "Grok 4",
        icon: <VendorIcon vendor="x-ai" />,
        reasoning: { mode: "fixed" },
      },
      {
        id: "moonshotai/kimi-k2",
        displayName: "Kimi K2",
        icon: <VendorIcon vendor="moonshotai" label="Moonshot AI" />,
        reasoning: { mode: "none" },
        disabled: true,
        disabledReason: "Needs an OpenRouter key",
      },
    ],
  },
  {
    id: "arf",
    label: "ARF",
    icon: <HarnessIcon harness="arf" />,
    disabled: true,
    disabledReason: "Not set up on this server. Ask an admin.",
    models: [],
  },
];

const wait = () => new Promise((resolve) => setTimeout(resolve, 400));

function Selection({ selection }: { selection: ModelPickerSelection }) {
  return (
    <span className="font-mono text-xs text-muted-foreground">
      {[selection.groupId, selection.modelId, selection.reasoningLevel].filter(Boolean).join(" · ")}
    </span>
  );
}

function FlatPicker() {
  const [selection, setSelection] = React.useState<ModelPickerSelection>({
    modelId: "smart-2",
    reasoningLevel: "medium",
  });
  return (
    <Row>
      <ModelPicker
        models={pickerModels}
        capabilities={pickerCapabilities}
        value={selection.modelId}
        defaultValue="fast-1"
        {...(selection.reasoningLevel ? { reasoningLevel: selection.reasoningLevel } : {})}
        onSelectionChange={async (next) => {
          await wait();
          setSelection(next);
        }}
      />
      <Selection selection={selection} />
    </Row>
  );
}

function IconPicker() {
  const models = agentGroups[1]!.models;
  const [selection, setSelection] = React.useState<ModelPickerSelection>({
    modelId: "openai/gpt-5",
    reasoningLevel: "medium",
  });
  return (
    <Row>
      <ModelPicker
        models={models}
        value={selection.modelId}
        defaultValue="openai/gpt-5"
        {...(selection.reasoningLevel ? { reasoningLevel: selection.reasoningLevel } : {})}
        onSelectionChange={async (next) => {
          await wait();
          setSelection(next);
        }}
      />
      <Selection selection={selection} />
    </Row>
  );
}

function GroupedPicker({ layout }: { layout: "auto" | "drawer" }) {
  const [selection, setSelection] = React.useState<ModelPickerSelection>({
    groupId: "claude",
    modelId: "opus",
    reasoningLevel: "high",
  });
  return (
    <Row>
      <ModelPicker
        groups={agentGroups}
        group={selection.groupId}
        value={selection.modelId}
        {...(selection.reasoningLevel ? { reasoningLevel: selection.reasoningLevel } : {})}
        layout={layout}
        labels={{ title: "Agent", group: "Harness" }}
        onSelectionChange={async (next) => {
          await wait();
          setSelection(next);
        }}
      />
      <Selection selection={selection} />
    </Row>
  );
}

/** The two segments of golem's agent picker as one pill: a harness label and a model picker. */
function PillPicker() {
  const [selection, setSelection] = React.useState<ModelPickerSelection>({
    modelId: "openai/gpt-5",
    reasoningLevel: "low",
  });
  return (
    <ButtonGroup shape="pill" aria-label="Agent">
      <ButtonGroupText className="h-6 gap-1.5 bg-background px-2.5 text-xs">
        <HarnessIcon harness="opencode" size={14} />
        opencode
      </ButtonGroupText>
      <ModelPicker
        models={agentGroups[1]!.models}
        value={selection.modelId}
        {...(selection.reasoningLevel ? { reasoningLevel: selection.reasoningLevel } : {})}
        size="xs"
        align="end"
        onSelectionChange={async (next) => {
          await wait();
          setSelection(next);
        }}
      />
    </ButtonGroup>
  );
}

/**
 * A chat whose harness is fixed: one group, its mark as `triggerPrefix`. The trigger shows the
 * model only, and is still named "Agent: opencode · GPT-5 · Medium" for screen readers.
 */
function LockedGroupPicker() {
  const opencode = agentGroups[1]!;
  const [selection, setSelection] = React.useState<ModelPickerSelection>({
    groupId: "opencode",
    modelId: "openai/gpt-5",
    reasoningLevel: "medium",
  });
  return (
    <Row>
      <ModelPicker
        groups={[opencode]}
        group="opencode"
        value={selection.modelId}
        {...(selection.reasoningLevel ? { reasoningLevel: selection.reasoningLevel } : {})}
        variant="ghost"
        size="xs"
        className="rounded-full"
        triggerPrefix={<HarnessIcon harness="opencode" size={14} decorative />}
        labels={{ title: "Agent", group: "Harness" }}
        onSelectionChange={async (next) => {
          await wait();
          setSelection(next);
        }}
      />
      <Selection selection={selection} />
    </Row>
  );
}

/** One model, nothing to choose: the trigger is disabled, and `openRequest` still shows the list. */
function SingleChoicePicker() {
  const [openRequest, setOpenRequest] = React.useState(0);
  return (
    <Row>
      <ModelPicker
        models={[{ id: "haiku", displayName: "Haiku", reasoning: { mode: "none" } }]}
        value="haiku"
        openRequest={openRequest}
        layout="popover"
        onSelectionChange={async () => {}}
      />
      <Button variant="outline" size="sm" onClick={() => setOpenRequest((count) => count + 1)}>
        /model
      </Button>
    </Row>
  );
}

export function ModelPickerDemo() {
  return (
    <div className="grid gap-4 text-sm">
      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">Flat list (0.3 API)</span>
        <FlatPicker />
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          An icon per model, a disabled model, reasoning on each model
        </span>
        <IconPicker />
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          Groups with icons and a disabled group (a drawer on phones)
        </span>
        <GroupedPicker layout="auto" />
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          <code className="font-mono">layout="drawer"</code> on every screen
        </span>
        <GroupedPicker layout="drawer" />
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          In a pill-shaped ButtonGroup
        </span>
        <PillPicker />
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          <code className="font-mono">triggerPrefix</code>: one group, its mark before the model
        </span>
        <LockedGroupPicker />
      </div>
      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          One choice: <code className="font-mono">openRequest</code> opens the disabled picker
        </span>
        <SingleChoicePicker />
      </div>
    </div>
  );
}
