// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable.js";

describe("Resizable", () => {
  beforeEach(() => {
    // jsdom has no ResizeObserver, which react-resizable-panels uses to measure the group.
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("renders panels separated by a focusable handle", () => {
    const { container } = render(
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="30%">Sidebar</ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="70%">Content</ResizablePanel>
      </ResizablePanelGroup>,
    );

    expect(container.querySelector('[data-slot="resizable-panel-group"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-slot="resizable-panel"]')).toHaveLength(2);
    expect(screen.getByText("Sidebar")).toBeTruthy();
    expect(screen.getByText("Content")).toBeTruthy();

    const handle = screen.getByRole("separator");
    expect(handle.dataset.slot).toBe("resizable-handle");
    expect(handle.getAttribute("tabindex")).toBe("0");
    // withHandle renders the grip.
    expect(handle.querySelector("div")).not.toBeNull();
  });
});
