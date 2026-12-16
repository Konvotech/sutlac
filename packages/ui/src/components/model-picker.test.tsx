// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  defaultReasoningLevelLabels,
  ModelPicker,
  type ModelPickerCapability,
  type ModelPickerGroup,
  type ModelPickerSelection,
} from "./model-picker.js";
import { StringsProvider } from "../lib/strings.js";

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

describe("ModelPicker openRequest", () => {
  afterEach(cleanup);

  it("opens the picker on a new request, also when there is only one choice", async () => {
    const one = [{ id: "fast-1", displayName: "Fast" }];
    const view = render(
      <ModelPicker
        models={one}
        capabilities={capabilities}
        value="fast-1"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Model: Fast" }) as HTMLButtonElement;
    expect(trigger.disabled).toBe(true);
    expect(screen.queryByRole("menuitem")).toBeNull();

    view.rerender(
      <ModelPicker
        models={one}
        capabilities={capabilities}
        value="fast-1"
        layout="popover"
        openRequest={1}
        onSelectionChange={vi.fn()}
      />,
    );
    expect(await screen.findByRole("menuitem", { name: "Fast fast-1" })).toBeTruthy();
  });

  it("stays closed while disabled", () => {
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="fast-1"
        layout="popover"
        openRequest={1}
        disabled
        onSelectionChange={vi.fn()}
      />,
    );
    expect(screen.queryByRole("menuitem")).toBeNull();
  });
});

describe("ModelPicker reasoning level names", () => {
  afterEach(cleanup);

  const german = { modelPicker: { title: "Modell", levels: { medium: "Mittel", high: "Hoch" } } };

  it("names the levels from StringsProvider in the trigger and the popover", async () => {
    render(
      <StringsProvider strings={german}>
        <ModelPicker
          models={models}
          capabilities={capabilities}
          value="smart-2"
          reasoningLevel="high"
          layout="popover"
          onSelectionChange={vi.fn()}
        />
      </StringsProvider>,
    );
    await openTrigger("Modell: Smart · Hoch");
    const smart = await screen.findByRole("menuitem", { name: "Smart smart-2" });
    await act(async () => {
      fireEvent.click(smart);
    });
    const submenu = await screen.findByRole("menu", { name: "Smart reasoning" });
    expect(
      within(submenu)
        .getAllByRole("menuitemradio")
        .map((item) => item.textContent),
    ).toEqual(["Low", "Mittel · Default", "Hoch"]);
  });

  it("lets the labels prop win, level by level, also in the drawer", async () => {
    render(
      <StringsProvider strings={german}>
        <ModelPicker
          models={models}
          capabilities={capabilities}
          value="smart-2"
          reasoningLevel="medium"
          layout="drawer"
          labels={{ levels: { low: "Wenig", medium: "Normal" } }}
          onSelectionChange={vi.fn()}
        />
      </StringsProvider>,
    );
    await openTrigger("Modell: Smart · Normal");
    const drawer = await screen.findByRole("dialog", { name: "Modell" });
    const reasoning = within(drawer).getByRole("group", { name: "Reasoning" });
    expect(
      within(reasoning)
        .getAllByRole("button")
        .map((level) => level.textContent),
    ).toEqual(["Wenig", "Normal", "Hoch"]);
  });

  it("keeps the English names without a provider or labels", () => {
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="smart-2"
        reasoningLevel="xhigh"
        labels={{ levels: {} }}
        onSelectionChange={vi.fn()}
      />,
    );
    // xhigh is not offered: the model's default level, in English.
    expect(screen.getByRole("button", { name: "Model: Smart · Medium" })).toBeTruthy();
    expect(defaultReasoningLevelLabels.xhigh).toBe("Extra high");
  });
});

describe("ModelPicker scrolling", () => {
  afterEach(cleanup);

  it("contains the overscroll of the popover's list, which is what scrolls", async () => {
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
    const fast = await screen.findByRole("menuitem", { name: "Fast fast-1" });
    const list = fast.closest('[data-slot="model-picker-list"]');
    expect(list).not.toBeNull();
    expect(list!.classList.contains("overflow-y-auto")).toBe(true);
    expect(list!.classList.contains("overscroll-contain")).toBe(true);
  });
});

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
    // Without `group`, the group is the first one that lists the value. The accessible name
    // names the group even when the visible label leaves it out.
    const kimi = screen.getByRole("button", { name: "Model: opencode · Kimi · Fixed" });
    expect(kimi.textContent).toBe("Kimi · Fixed");
  });

  it("shows triggerPrefix before the icon and keeps the group in the accessible name", () => {
    render(
      <ModelPicker
        groups={[groups[0]!]}
        group="claude-code"
        value="opus"
        reasoningLevel="medium"
        layout="popover"
        triggerPrefix={<span data-testid="prefix">CC</span>}
        onSelectionChange={vi.fn()}
      />,
    );
    // One group: the label leaves it out, the accessible name keeps it.
    const trigger = screen.getByRole("button", { name: "Model: Claude Code · Opus · Medium" });
    const prefix = within(trigger).getByTestId("prefix");
    expect(prefix.parentElement?.getAttribute("data-slot")).toBe("model-picker-prefix");
    const icon = within(trigger).getByTestId("icon-anthropic");
    expect(prefix.compareDocumentPosition(icon) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(trigger.textContent).toBe("CCOpus · Medium");
  });

  it("does not repeat the group's icon next to triggerPrefix for a model without an icon", () => {
    const view = render(
      <ModelPicker
        groups={[groups[0]!]}
        group="claude-code"
        value="haiku"
        layout="popover"
        onSelectionChange={vi.fn()}
      />,
    );
    const name = "Model: Claude Code · Haiku";
    expect(
      within(screen.getByRole("button", { name })).getByTestId("icon-claude-code"),
    ).toBeTruthy();

    view.rerender(
      <ModelPicker
        groups={[groups[0]!]}
        group="claude-code"
        value="haiku"
        layout="popover"
        triggerPrefix={<span data-testid="prefix">CC</span>}
        onSelectionChange={vi.fn()}
      />,
    );
    const trigger = screen.getByRole("button", { name });
    expect(within(trigger).getByTestId("prefix")).toBeTruthy();
    expect(within(trigger).queryByTestId("icon-claude-code")).toBeNull();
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

describe("ModelPicker locked group", () => {
  afterEach(cleanup);

  const REASON = "A chat keeps the harness it started with.";
  const tooltip = () => document.querySelector("[data-model-picker-lock]");

  async function focusTrigger(trigger: HTMLElement) {
    await act(async () => {
      trigger.focus();
    });
    await vi.waitFor(() => expect(tooltip()).not.toBeNull());
  }

  it("offers only the group in use, and says why in a tooltip and under its header", async () => {
    const onSelectionChange = vi.fn(async (_selection: ModelPickerSelection) => {});
    render(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="opus"
        reasoningLevel="medium"
        layout="popover"
        groupLocked
        groupLockedReason={REASON}
        triggerPrefix={<span data-testid="prefix">CC</span>}
        onSelectionChange={onSelectionChange}
      />,
    );
    // The other groups are not offered, so the label leaves the group out; the name keeps it.
    const trigger = screen.getByRole("button", { name: "Model: Claude Code · Opus · Medium" });
    expect(trigger.textContent).toContain("Opus · Medium");
    expect(trigger.textContent).not.toContain("Claude Code ·");
    expect(trigger.hasAttribute("data-group-locked")).toBe(true);
    // Screen readers get the reason as the trigger's description.
    const description = document.getElementById(trigger.getAttribute("aria-describedby")!);
    expect(description?.textContent).toBe(REASON);

    await focusTrigger(trigger);
    expect(tooltip()!.textContent).toBe(`Claude Code${REASON}`);

    await openTrigger(/^Model: /);
    const claude = await screen.findByRole("group", { name: "Claude Code" });
    expect(claude.hasAttribute("data-locked")).toBe(true);
    expect(claude.querySelector('[data-slot="model-picker-lock-reason"]')?.textContent).toBe(
      REASON,
    );
    expect(screen.queryByRole("group", { name: "opencode" })).toBeNull();
    expect(screen.queryByRole("group", { name: "ARF" })).toBeNull();
    // The tooltip stays out of the way while the list is open.
    await vi.waitFor(() => expect(tooltip()).toBeNull());

    await act(async () => {
      fireEvent.click(screen.getByRole("menuitem", { name: "Haiku haiku" }));
    });
    expect(onSelectionChange).toHaveBeenCalledWith({ modelId: "haiku", groupId: "claude-code" });
  });

  it("keeps a trigger with one choice focusable, so the reason still shows", async () => {
    const one: ModelPickerGroup[] = [
      {
        id: "claude-code",
        label: "Claude Code",
        models: [{ id: "opus", displayName: "Opus", reasoning: { mode: "none" } }],
      },
      groups[1]!,
    ];
    render(
      <ModelPicker
        groups={one}
        group="claude-code"
        value="opus"
        layout="popover"
        groupLocked
        groupLockedReason={REASON}
        onSelectionChange={vi.fn()}
      />,
    );
    // One model in the locked group: nothing to choose, even though opencode has models.
    const trigger = screen.getByRole("button", { name: "Model: Claude Code · Opus" });
    expect(trigger.hasAttribute("disabled")).toBe(false);
    expect(trigger.getAttribute("aria-disabled")).toBe("true");
    await focusTrigger(trigger);
    expect(tooltip()!.textContent).toContain(REASON);
    await openTrigger(/^Model: /);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("shows the group with a lock and the reason in place of the switcher in the drawer", async () => {
    render(
      <ModelPicker
        groups={groups}
        group="claude-code"
        value="opus"
        reasoningLevel="medium"
        layout="drawer"
        labels={{ title: "Agent", group: "Harness" }}
        groupLocked
        groupLockedReason={REASON}
        onSelectionChange={vi.fn()}
      />,
    );
    await openTrigger(/^Agent: Claude Code · Opus · Medium$/);
    const drawer = await screen.findByRole("dialog", { name: "Agent" });
    const locked = drawer.querySelector('[data-slot="model-picker-locked-group"]')!;
    expect(locked.textContent).toBe(`Claude Code${REASON}`);
    // No switcher: neither the other groups nor a button for this one.
    expect(within(drawer).queryByRole("button", { name: "opencode" })).toBeNull();
    expect(within(drawer).queryByRole("button", { name: "Claude Code" })).toBeNull();
    expect(within(drawer).getAllByRole("radio")).toHaveLength(2);
  });

  it("locks without a tooltip or note when there is no reason", async () => {
    render(
      <ModelPicker
        groups={groups}
        group="opencode"
        value="gpt-5"
        layout="popover"
        groupLocked
        onSelectionChange={vi.fn()}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Model: opencode · GPT-5 · Medium" });
    expect(trigger.hasAttribute("aria-describedby")).toBe(false);
    await openTrigger(/^Model: /);
    const opencode = await screen.findByRole("group", { name: "opencode" });
    expect(opencode.querySelector('[data-slot="model-picker-lock-reason"]')).toBeNull();
    expect(screen.queryByRole("group", { name: "Claude Code" })).toBeNull();
    expect(tooltip()).toBeNull();
  });

  it("does nothing without groups", () => {
    render(
      <ModelPicker
        models={models}
        capabilities={capabilities}
        value="smart-2"
        layout="popover"
        groupLocked
        groupLockedReason={REASON}
        onSelectionChange={vi.fn()}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Model: Smart · Medium" });
    expect(trigger.hasAttribute("aria-describedby")).toBe(false);
    expect(trigger.hasAttribute("data-group-locked")).toBe(false);
  });
});
