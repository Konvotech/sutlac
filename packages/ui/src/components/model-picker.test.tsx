// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ModelPicker, type ModelPickerCapability } from "./model-picker.js";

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
