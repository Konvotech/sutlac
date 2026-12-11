// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ModelPicker,
  type ModelPickerCapability,
  type ModelPickerGroup,
  type ModelPickerSelection,
} from "./model-picker.js";

const models = [
  { id: "fast-1", displayName: "Fast" },
  { id: "smart-2", displayName: "Smart" },
];
const capabilities: ModelPickerCapability[] = [
  { modelId: "fast-1", reasoning: { mode: "none" } },
  {
    modelId: "smart-2",
    reasoning: { mode: "selectable", levels: ["low", "medium", "high"], defaultLevel: "medium" },
  },
];

describe("ModelPicker", () => {
  afterEach(cleanup);

  it("labels the trigger with the applied model and reasoning level", () => {
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="smart-2"
        reasoningLevel="high"
        onSelectionChange={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Model: Smart · High" })).toBeTruthy();
  });

  it("falls back to the default level when the requested one is not offered", () => {
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="smart-2"
        reasoningLevel="max"
        onSelectionChange={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Model: Smart · Medium" })).toBeTruthy();
  });

  it("accepts richer capability records, such as the ARF API contract's", () => {
    const withExtras = capabilities.map((capability) => ({ ...capability, contextWindow: 1000 }));
    render(
      <ModelPicker
        models={models}
        capabilities={withExtras}
        defaultValue="fast-1"
        onSelectionChange={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Model: Fast" })).toBeTruthy();
  });

  it("requires a capability for every allowed model", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() =>
      render(
        <ModelPicker
          models={models}
          capabilities={capabilities.slice(0, 1)}
          value="smart-2"
          onSelectionChange={vi.fn()}
        />,
      ),
    ).toThrow("Missing capability for allowed model smart-2.");
    vi.restoreAllMocks();
  });
});

const Mark = ({ name }: { name: string }) => <svg data-testid={`icon-${name}`} />;

const groups: ModelPickerGroup[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    icon: <Mark name="claude-code" />,
    defaultValue: "opus",
    models: [
      {
        id: "opus",
        displayName: "Opus",
        icon: <Mark name="anthropic" />,
        reasoning: { mode: "selectable", levels: ["low", "medium", "high"], defaultLevel: "high" },
      },
      { id: "haiku", displayName: "Haiku", reasoning: { mode: "none" } },
    ],
  },
  {
    id: "opencode",
    label: "opencode",
    icon: <Mark name="opencode" />,
    defaultValue: "gpt-5",
    preferredValue: "kimi",
    models: [
      {
        id: "gpt-5",
        displayName: "GPT-5",
        icon: <Mark name="openai" />,
        reasoning: {
          mode: "selectable",
          levels: ["low", "medium", "high"],
          defaultLevel: "medium",
        },
      },
      { id: "kimi", displayName: "Kimi", reasoning: { mode: "fixed" } },
      {
        id: "grok",
        displayName: "Grok",
        reasoning: { mode: "none" },
        disabled: true,
        disabledReason: "Needs an xAI key",
      },
    ],
  },
  {
    id: "arf",
    label: "ARF",
    disabled: true,
    disabledReason: "Not set up on this server. Ask an admin.",
    models: [{ id: "arf-1", displayName: "ARF 1", reasoning: { mode: "none" } }],
  },
];

async function openTrigger(name: RegExp | string) {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name }));
  });
}

describe("ModelPicker icons", () => {
  afterEach(cleanup);

  it("shows the model's icon before its name in the trigger and in the list", async () => {
    render(
      <ModelPicker
        models={[
          { id: "fast-1", displayName: "Fast", icon: <Mark name="fast" /> },
          { id: "smart-2", displayName: "Smart" },
        ]}
        capabilities={capabilities}
        value="fast-1"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Model: Fast" });
    const icon = within(trigger).getByTestId("icon-fast");
    expect(icon.closest('[data-slot="model-picker-icon"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );

    await openTrigger("Model: Fast");
    const fast = await screen.findByRole("menuitem", { name: "Fast fast-1" });
    expect(within(fast).getByTestId("icon-fast")).toBeTruthy();
    // A model without an icon keeps an empty slot, so the names line up.
    const smart = screen.getByRole("menuitem", { name: "Smart smart-2" });
    const slot = smart.querySelector('[data-slot="model-picker-icon"]');
    expect(slot).not.toBeNull();
    expect(slot!.childElementCount).toBe(0);
  });

  it("renders no icon slots when no model has an icon", async () => {
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="fast-1"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    await openTrigger("Model: Fast");
    await screen.findByRole("menuitem", { name: "Fast fast-1" });
    expect(document.querySelector('[data-slot="model-picker-icon"]')).toBeNull();
  });

  it("reports a flat selection without a groupId, as before", async () => {
    const onSelectionChange = vi.fn(async (_selection: ModelPickerSelection) => {});
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="smart-2"
        layout="popover"
        onSelectionChange={onSelectionChange}
      />,
    );
    await openTrigger("Model: Smart · Medium");
    await act(async () => {
      fireEvent.click(await screen.findByRole("menuitem", { name: "Fast fast-1" }));
    });
    expect(onSelectionChange).toHaveBeenCalledWith({ modelId: "fast-1" });
  });
});

describe("ModelPicker groups", () => {
  afterEach(cleanup);

  it("names the group in the trigger and shows the model's icon, or the group's", () => {
    const view = render(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="opus"
        reasoningLevel="medium"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Model: Claude Code · Opus · Medium" });
    expect(within(trigger).getByTestId("icon-anthropic")).toBeTruthy();

    view.rerender(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="haiku"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    const haiku = screen.getByRole("button", { name: "Model: Claude Code · Haiku" });
    expect(within(haiku).getByTestId("icon-claude-code")).toBeTruthy();

    view.rerender(
      <ModelPicker
        groups={groups}
        value="kimi"
        showGroupInTrigger={false}
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    // Without `group`, the group is the first one that lists the value.
    expect(screen.getByRole("button", { name: "Model: Kimi · Fixed" })).toBeTruthy();
  });

  it("lists the models under group headers, with disabled entries and their reasons", async () => {
    render(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="opus"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    await openTrigger(/^Model: /);
    const claude = await screen.findByRole("group", { name: "Claude Code" });
    expect(
      within(claude)
        .getAllByRole("menuitem")
        .map((item) => item.textContent),
    ).toEqual(["Opusopus · Default", "Haikuhaiku"]);
    const opencode = screen.getByRole("group", { name: "opencode" });
    const grok = within(opencode).getByRole("menuitem", { name: "Grok grok" });
    expect((grok as HTMLButtonElement).disabled).toBe(true);
    expect(grok.textContent).toContain("Needs an xAI key");

    const arf = screen.getByRole("group", { name: "ARF" });
    expect(arf.hasAttribute("data-disabled")).toBe(true);
    expect(within(arf).queryAllByRole("menuitem")).toHaveLength(0);
    expect(arf.textContent).toContain("Not set up on this server. Ask an admin.");
  });

  it("reports the group of the chosen model", async () => {
    const onSelectionChange = vi.fn(async (_selection: ModelPickerSelection) => {});
    render(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="opus"
        layout="popover"
        onSelectionChange={onSelectionChange}
      />,
    );
    await openTrigger(/^Model: /);
    await act(async () => {
      fireEvent.click(await screen.findByRole("menuitem", { name: "Kimi kimi" }));
    });
    expect(onSelectionChange).toHaveBeenCalledWith({ modelId: "kimi", groupId: "opencode" });
  });

  it("searches across groups", async () => {
    render(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="opus"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    await openTrigger(/^Model: /);
    const search = await screen.findByLabelText("Search allowed models");
    await act(async () => {
      fireEvent.change(search, { target: { value: "gpt" } });
    });
    expect(screen.getAllByRole("menuitem").map((item) => item.getAttribute("aria-label"))).toEqual([
      "GPT-5 gpt-5",
    ]);
    expect(screen.queryByRole("group", { name: "ARF" })).toBeNull();
  });

  it("takes each model's reasoning instead of a capabilities list", () => {
    render(
      <ModelPicker
        groups={groups}
        group="opencode"
        value="gpt-5"
        reasoningLevel="max"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Model: opencode · GPT-5 · Medium" })).toBeTruthy();
  });
});

describe("ModelPicker drawer layout", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  function renderDrawer(onSelectionChange = vi.fn(async (_selection: ModelPickerSelection) => {})) {
    render(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="opus"
        reasoningLevel="medium"
        layout="drawer"
        labels={{ title: "Agent", group: "Harness" }}
        onSelectionChange={onSelectionChange}
      />,
    );
    return onSelectionChange;
  }

  it("opens a drawer with the groups, the models as radio rows and the levels below", async () => {
    renderDrawer();
    await openTrigger(/^Agent: Claude Code · Opus · Medium$/);
    const drawer = await screen.findByRole("dialog", { name: "Agent" });
    expect(drawer.getAttribute("data-slot")).toBe("drawer-popup");

    const harness = within(drawer).getByRole("group", { name: "Harness" });
    const harnessItems = within(harness).getAllByRole("button");
    expect(harnessItems.map((item) => item.textContent)).toEqual([
      "Claude Code",
      "opencode",
      "ARF",
    ]);
    expect(harnessItems[0]!.getAttribute("aria-pressed")).toBe("true");
    expect(
      harnessItems[2]!.hasAttribute("disabled") || harnessItems[2]!.hasAttribute("data-disabled"),
    ).toBe(true);
    expect(drawer.textContent).toContain("ARF: Not set up on this server. Ask an admin.");

    const radios = within(drawer).getAllByRole("radio");
    expect(radios).toHaveLength(2);
    expect(radios[0]!.getAttribute("aria-checked")).toBe("true");

    const reasoning = within(drawer).getByRole("group", { name: "Reasoning" });
    const levels = within(reasoning).getAllByRole("button");
    expect(levels.map((level) => level.textContent)).toEqual(["Low", "Medium", "High"]);
    expect(levels[1]!.getAttribute("aria-pressed")).toBe("true");
  });

  it("applies a level, a model and a group, and stays open until Done", async () => {
    const onSelectionChange = renderDrawer();
    await openTrigger(/^Agent: /);
    const drawer = await screen.findByRole("dialog", { name: "Agent" });

    await act(async () => {
      fireEvent.click(within(drawer).getByRole("button", { name: "High" }));
    });
    expect(onSelectionChange).toHaveBeenLastCalledWith({
      modelId: "opus",
      reasoningLevel: "high",
      groupId: "claude-code",
    });

    await act(async () => {
      fireEvent.click(within(drawer).getAllByRole("radio")[1]!);
    });
    expect(onSelectionChange).toHaveBeenLastCalledWith({
      modelId: "haiku",
      groupId: "claude-code",
    });

    await act(async () => {
      fireEvent.click(within(drawer).getByRole("button", { name: "opencode" }));
    });
    // Switching group picks its preferred model.
    expect(onSelectionChange).toHaveBeenLastCalledWith({ modelId: "kimi", groupId: "opencode" });
    expect(screen.getByRole("dialog", { name: "Agent" })).toBeTruthy();

    await act(async () => {
      fireEvent.click(within(drawer).getByRole("button", { name: "Done" }));
    });
    await vi.waitFor(() => expect(screen.queryByRole("dialog", { name: "Agent" })).toBeNull());
  });

  it("disables models that can't be chosen and shows why", async () => {
    render(
      <ModelPicker
        groups={groups}
        group="opencode"
        value="gpt-5"
        layout="drawer"
        onSelectionChange={vi.fn()}
      />,
    );
    await openTrigger(/^Model: /);
    const drawer = await screen.findByRole("dialog", { name: "Model" });
    const radios = within(drawer).getAllByRole("radio");
    expect(radios).toHaveLength(3);
    expect(radios[2]!.getAttribute("aria-disabled")).toBe("true");
    expect(drawer.textContent).toContain("Needs an xAI key");
  });

  it("is the default layout on phones", async () => {
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(390);
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="smart-2"
        onSelectionChange={vi.fn()}
      />,
    );
    await openTrigger("Model: Smart · Medium");
    const drawer = await screen.findByRole("dialog", { name: "Model" });
    // A flat list has no group section.
    expect(within(drawer).queryByRole("group", { name: "Group" })).toBeNull();
    expect(within(drawer).getAllByRole("radio")).toHaveLength(2);
  });
});
