// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "./sidebar.js";

function Example({ side }: { side?: "left" | "right" }) {
  return (
    <SidebarProvider>
      <Sidebar side={side}>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>Inbox</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  );
}

function setWidth(width: number) {
  vi.spyOn(window, "innerWidth", "get").mockReturnValue(width);
}

describe("Sidebar", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("is an inline panel on desktop, with no drawer", () => {
    setWidth(1280);
    const { container } = render(<Example />);
    const sidebar = container.querySelector('[data-slot="sidebar"]')!;
    expect(sidebar.getAttribute("data-state")).toBe("expanded");
    expect(container.querySelector('[data-slot="sidebar-container"]')).not.toBeNull();
    expect(screen.getByText("Inbox")).toBeTruthy();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens as a drawer that swipes closed to the left on phones", async () => {
    setWidth(390);
    render(<Example />);
    expect(screen.queryByText("Inbox")).toBeNull();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Open sidebar" }));
    });
    const drawer = await screen.findByRole("dialog", { name: "Sidebar" });
    expect(drawer.getAttribute("data-slot")).toBe("sidebar");
    expect(drawer.getAttribute("data-mobile")).toBe("true");
    expect(drawer.getAttribute("data-swipe-direction")).toBe("left");
    expect(drawer.getAttribute("data-swipe-axis")).toBe("x");
    expect(drawer.className).toContain("bg-sidebar");
    expect(drawer.style.getPropertyValue("--sidebar-width")).toBe("18rem");
    expect(screen.getByText("Inbox")).toBeTruthy();
    expect(document.querySelector('[data-slot="sheet-content"]')).toBeNull();

    await act(async () => {
      fireEvent.keyDown(drawer, { key: "Escape" });
    });
    await vi.waitFor(() => expect(screen.queryByRole("dialog", { name: "Sidebar" })).toBeNull());
  });

  it("swipes to the right for a right-hand sidebar", async () => {
    setWidth(390);
    render(<Example side="right" />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Open sidebar" }));
    });
    const drawer = await screen.findByRole("dialog", { name: "Sidebar" });
    expect(drawer.getAttribute("data-swipe-direction")).toBe("right");
  });
});
