// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import * as React from "react";
import type { PanelImperativeHandle } from "react-resizable-panels";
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

  function Split({
    open,
    openSize,
    maximized,
    onOpenChange,
    panelRef,
  }: {
    open?: boolean;
    openSize?: React.ComponentProps<typeof ResizablePanel>["openSize"];
    maximized?: boolean;
    onOpenChange?: (open: boolean) => void;
    panelRef?: React.Ref<PanelImperativeHandle | null>;
  }) {
    return (
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="main" defaultSize="70%">
          Content
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel
          id="side"
          defaultSize="30%"
          minSize="20%"
          {...(open === undefined ? {} : { open })}
          {...(openSize === undefined ? {} : { openSize })}
          {...(maximized === undefined ? {} : { maximized })}
          {...(onOpenChange ? { onOpenChange } : {})}
          {...(panelRef ? { panelRef } : {})}
        >
          Side
        </ResizablePanel>
      </ResizablePanelGroup>
    );
  }

  // jsdom lays nothing out (every group is 0px wide), so the panels' sizes are not what a
  // browser gives them: these tests follow the collapsed state only.
  it("collapses and expands a panel with open", () => {
    const panel = React.createRef<PanelImperativeHandle | null>();
    const view = render(<Split open panelRef={panel} />);
    const side = document.getElementById("side")!;
    expect(side.getAttribute("data-state")).toBe("open");
    expect(panel.current!.isCollapsed()).toBe(false);

    view.rerender(<Split open={false} panelRef={panel} />);
    expect(side.getAttribute("data-state")).toBe("closed");
    expect(panel.current!.isCollapsed()).toBe(true);
    expect(panel.current!.getSize().asPercentage).toBe(0);

    view.rerender(<Split open panelRef={panel} />);
    expect(side.getAttribute("data-state")).toBe("open");
    expect(panel.current!.isCollapsed()).toBe(false);
    expect(panel.current!.getSize().asPercentage).toBeGreaterThan(0);
  });

  /** Renders `Split` and records what the panel is told to do through its handle. */
  function renderWithCalls(props: React.ComponentProps<typeof Split>) {
    const panel: { current: PanelImperativeHandle | null } = { current: null };
    const resize = vi.fn();
    const expand = vi.fn();
    const watched = new WeakSet<PanelImperativeHandle>();
    // jsdom lays nothing out, so the sizes the panel ends up at say little: record the calls. The
    // library sets the handle's methods again on each render, so keep the latest underneath.
    const watch = (
      handle: PanelImperativeHandle,
      name: "resize" | "expand",
      calls: typeof resize,
    ) => {
      let current = handle[name] as (...args: unknown[]) => void;
      Object.defineProperty(handle, name, {
        configurable: true,
        get:
          () =>
          (...args: unknown[]) => {
            calls(...args);
            current(...args);
          },
        set: (next: typeof current) => {
          current = next;
        },
      });
    };
    const panelRef = (handle: PanelImperativeHandle | null) => {
      panel.current = handle;
      if (!handle || watched.has(handle)) return;
      watched.add(handle);
      watch(handle, "resize", resize);
      watch(handle, "expand", expand);
    };
    const view = render(<Split {...props} panelRef={panelRef} />);
    const rerender = (next: React.ComponentProps<typeof Split>) =>
      view.rerender(<Split {...next} panelRef={panelRef} />);
    return { panel, resize, expand, rerender };
  }

  it("reopens at openSize instead of its last size", () => {
    const { panel, resize, expand, rerender } = renderWithCalls({ open: true, openSize: "50%" });
    // Mounting open uses defaultSize: openSize is only for opening.
    expect(resize).not.toHaveBeenCalled();

    rerender({ open: false, openSize: "50%" });
    expect(panel.current!.isCollapsed()).toBe(true);
    rerender({ open: true, openSize: "50%" });
    expect(resize).toHaveBeenCalledWith("50%");
    expect(expand).not.toHaveBeenCalled();
  });

  it("asks an openSize function each time it opens, and falls back to the last size", () => {
    let next: number | string | undefined = 480;
    const pick = vi.fn(() => next);
    const { resize, expand, rerender } = renderWithCalls({ open: true, openSize: pick });
    rerender({ open: false, openSize: pick });
    expect(pick).not.toHaveBeenCalled();
    rerender({ open: true, openSize: pick });
    expect(pick).toHaveBeenCalledTimes(1);
    expect(resize).toHaveBeenLastCalledWith(480);

    // Re-rendering with a new function while open does not move the panel.
    rerender({ open: true, openSize: () => "10%" });
    expect(resize).toHaveBeenCalledTimes(1);

    next = undefined;
    rerender({ open: false, openSize: pick });
    rerender({ open: true, openSize: pick });
    expect(pick).toHaveBeenCalledTimes(2);
    expect(resize).toHaveBeenCalledTimes(1);
    expect(expand).toHaveBeenCalledTimes(1);
  });

  it("reopens at its last size without openSize, as before", () => {
    const { resize, expand, rerender } = renderWithCalls({ open: true });
    rerender({ open: false });
    rerender({ open: true });
    expect(expand).toHaveBeenCalledTimes(1);
    expect(resize).not.toHaveBeenCalled();
  });

  it("hands the panel's handle to panelRef, as an object or a function", () => {
    const seen: (PanelImperativeHandle | null)[] = [];
    render(<Split open panelRef={(handle) => void seen.push(handle)} />);
    expect(typeof seen.at(-1)?.collapse).toBe("function");
  });

  it("leaves a panel without open alone: not collapsible, no state attribute", () => {
    const panel = React.createRef<PanelImperativeHandle | null>();
    render(<Split panelRef={panel} />);
    const side = document.getElementById("side")!;
    expect(side.hasAttribute("data-state")).toBe(false);
    expect(side.hasAttribute("data-maximized")).toBe(false);
    panel.current!.collapse();
    expect(panel.current!.isCollapsed()).toBe(false);
  });

  it("marks a maximized panel, which the group lays over the others", () => {
    const view = render(<Split maximized />);
    const side = document.getElementById("side")!;
    expect(side.hasAttribute("data-maximized")).toBe(true);
    // Still a direct child of the group, where the group's classes reach it.
    const group = view.container.querySelector('[data-slot="resizable-panel-group"]')!;
    expect(side.parentElement).toBe(group);
    const classes = group.className.split(" ");
    expect(classes).toContain("[&>[data-maximized]]:absolute!");
    expect(classes).toContain("[&:has(>[data-maximized])>:not([data-maximized])]:invisible");

    view.rerender(<Split maximized={false} />);
    expect(side.hasAttribute("data-maximized")).toBe(false);
  });
});
