// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Badge } from "./badge.js";
import { Button } from "./button.js";
import { Progress } from "./progress.js";
import { Sidebar, SidebarProvider, SidebarRail } from "./sidebar.js";
import { Spinner } from "./spinner.js";
import { Switch } from "./switch.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.js";

const BROAD_TRANSITION = ["transition", "all"].join("-");
const REDUCED_MOTION = "motion-reduce:transition-none";

describe("shared control motion", () => {
  beforeEach(() => {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1024 });
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("limits button and badge transitions while retaining interaction states", () => {
    render(
      <>
        <Button disabled aria-invalid="true">
          <Spinner />
          Saving
        </Button>
        <Badge variant="outline">Active</Badge>
      </>,
    );

    const button = screen.getByRole<HTMLButtonElement>("button", { name: "LoadingSaving" });
    expect(button.disabled).toBe(true);
    expect(button.className).toContain(
      "transition-[background-color,border-color,color,box-shadow,opacity,translate]",
    );
    expect(button.className).toContain("hover:bg-primary/80");
    expect(button.className).toContain("focus-visible:ring-3");
    expect(button.className).toContain("active:not-aria-[haspopup]:translate-y-px");
    expect(button.className).toContain("disabled:opacity-50");
    expect(button.className).toContain(REDUCED_MOTION);
    expect(button.className).not.toContain(BROAD_TRANSITION);

    const badge = screen.getByText("Active");
    expect(badge.className).toContain(
      "transition-[background-color,border-color,color,box-shadow]",
    );
    expect(badge.className).toContain("[a]:hover:bg-muted");
    expect(badge.className).toContain("focus-visible:ring-[3px]");
    expect(badge.className).toContain(REDUCED_MOTION);
    expect(badge.className).not.toContain(BROAD_TRANSITION);
  });

  it("keeps switch transitions interruptible through rapid checked-state changes", () => {
    render(<Switch aria-label="Notifications" />);

    const control = screen.getByRole("switch", { name: "Notifications" });
    expect(control.getAttribute("data-unchecked")).toBe("");

    fireEvent.click(control);
    fireEvent.click(control);
    fireEvent.click(control);

    expect(control.getAttribute("data-checked")).toBe("");
    expect(control.className).toContain(
      "transition-[background-color,border-color,box-shadow,opacity]",
    );
    expect(control.className).toContain("focus-visible:ring-3");
    expect(control.className).toContain("data-disabled:opacity-50");
    expect(control.className).toContain(REDUCED_MOTION);
    expect(control.className).not.toContain(BROAD_TRANSITION);

    const thumb = control.querySelector("[data-slot='switch-thumb']");
    expect(thumb?.className).toContain("transition-transform");
    expect(thumb?.className).toContain(REDUCED_MOTION);
  });

  it("keeps tab transitions interruptible through rapid active-state changes", () => {
    render(
      <Tabs defaultValue="first">
        <TabsList>
          <TabsTrigger value="first">First</TabsTrigger>
          <TabsTrigger value="second">Second</TabsTrigger>
          <TabsTrigger value="disabled" disabled>
            Disabled
          </TabsTrigger>
        </TabsList>
        <TabsContent value="first">First panel</TabsContent>
        <TabsContent value="second">Second panel</TabsContent>
      </Tabs>,
    );

    const first = screen.getByRole("tab", { name: "First" });
    const second = screen.getByRole("tab", { name: "Second" });
    const disabled = screen.getByRole("tab", { name: "Disabled" });

    fireEvent.click(second);
    fireEvent.click(first);
    fireEvent.click(second);

    expect(second.getAttribute("data-active")).toBe("");
    expect(first.hasAttribute("data-active")).toBe(false);
    expect(disabled.getAttribute("data-disabled")).toBe("");
    fireEvent.click(disabled);
    expect(second.getAttribute("data-active")).toBe("");
    expect(second.className).toContain(
      "transition-[background-color,border-color,color,box-shadow,opacity]",
    );
    expect(second.className).toContain("hover:text-foreground");
    expect(second.className).toContain("focus-visible:ring-[3px]");
    expect(second.className).toContain("data-active:bg-background");
    expect(second.className).toContain("disabled:opacity-50");
    expect(second.className).toContain(REDUCED_MOTION);
    expect(second.className).toContain("motion-reduce:after:transition-none");
    expect(second.className).not.toContain(BROAD_TRANSITION);
  });

  it("limits progress and sidebar rail transitions without animating unrelated geometry", () => {
    const progressView = render(<Progress value={25} />);
    const indicator = progressView.container.querySelector<HTMLElement>(
      "[data-slot='progress-indicator']",
    );

    expect(indicator?.style.width).toBe("25%");
    progressView.rerender(<Progress value={75} />);
    expect(indicator?.style.width).toBe("75%");
    expect(indicator?.className).toContain("transition-[width]");
    expect(indicator?.className).toContain(REDUCED_MOTION);
    expect(indicator?.className).not.toContain(BROAD_TRANSITION);

    progressView.unmount();
    render(
      <SidebarProvider>
        <Sidebar>
          <SidebarRail />
        </Sidebar>
      </SidebarProvider>,
    );

    const rail = screen.getByRole("button", { name: "Toggle Sidebar" });
    const sidebarGap = document.querySelector("[data-slot='sidebar-gap']");
    const sidebarContainer = document.querySelector("[data-slot='sidebar-container']");
    expect(sidebarGap?.className).toContain("transition-[width]");
    expect(sidebarContainer?.className).toContain("transition-[left,right,width]");
    expect(rail.className).toContain("transition-colors");
    expect(rail.className).toContain(REDUCED_MOTION);
    expect(rail.className).not.toContain(BROAD_TRANSITION);
    expect(rail.className).not.toContain("transition-[left,right,width]");
  });
});
