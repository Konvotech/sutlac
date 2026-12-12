// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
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

function clearCookies() {
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0]!.trim();
    if (name) document.cookie = `${name}=; path=/; max-age=0`;
  }
}

const sidebarState = (container: HTMLElement) =>
  container.querySelector('[data-slot="sidebar"]')!.getAttribute("data-state");

const pressShortcut = (target: Element | Window, init: KeyboardEventInit = { ctrlKey: true }) =>
  act(() => {
    fireEvent.keyDown(target, { key: "b", ...init });
  });

describe("Sidebar", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    clearCookies();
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

  it("toggles with Ctrl+B and ⌘B, but not while typing in a text field", () => {
    setWidth(1280);
    const { container } = render(
      <>
        <Example />
        <input aria-label="Name" />
        <input type="checkbox" aria-label="Check" />
        <textarea aria-label="Notes" />
        <div contentEditable suppressContentEditableWarning data-testid="editor">
          <p>text</p>
        </div>
      </>,
    );
    expect(sidebarState(container)).toBe("expanded");
    pressShortcut(window);
    expect(sidebarState(container)).toBe("collapsed");
    pressShortcut(document.body, { metaKey: true, key: "B" });
    expect(sidebarState(container)).toBe("expanded");

    for (const field of [
      screen.getByLabelText("Name"),
      screen.getByLabelText("Notes"),
      screen.getByTestId("editor").querySelector("p")!,
    ]) {
      const event = new KeyboardEvent("keydown", { key: "b", ctrlKey: true, bubbles: true });
      act(() => {
        field.dispatchEvent(event);
      });
      expect(event.defaultPrevented).toBe(false);
      expect(sidebarState(container)).toBe("expanded");
    }
    // A checkbox takes no text, so the shortcut works on it.
    pressShortcut(screen.getByLabelText("Check"));
    expect(sidebarState(container)).toBe("collapsed");
  });

  it("leaves a key alone that another listener already handled", () => {
    setWidth(1280);
    const { container } = render(<Example />);
    const event = new KeyboardEvent("keydown", {
      key: "b",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    event.preventDefault();
    act(() => {
      document.body.dispatchEvent(event);
    });
    expect(sidebarState(container)).toBe("expanded");
  });

  it("turns the shortcut off or moves it to another key", () => {
    setWidth(1280);
    const off = render(
      <SidebarProvider keyboardShortcut={false}>
        <Sidebar />
      </SidebarProvider>,
    );
    pressShortcut(window);
    expect(sidebarState(off.container)).toBe("expanded");
    off.unmount();

    const other = render(
      <SidebarProvider keyboardShortcut="K">
        <Sidebar />
      </SidebarProvider>,
    );
    pressShortcut(window);
    expect(sidebarState(other.container)).toBe("expanded");
    pressShortcut(window, { key: "k", metaKey: true });
    expect(sidebarState(other.container)).toBe("collapsed");
  });

  it("remembers the state in a cookie for a year and starts from it", () => {
    setWidth(1280);
    const cookie = vi.spyOn(document, "cookie", "set");
    const first = render(<Example />);
    expect(sidebarState(first.container)).toBe("expanded");
    pressShortcut(window);
    expect(sidebarState(first.container)).toBe("collapsed");
    expect(cookie).toHaveBeenLastCalledWith(
      "sidebar_state=false; path=/; max-age=31536000; samesite=lax",
    );
    first.unmount();
    cookie.mockRestore();

    document.cookie = "other=1; path=/";
    document.cookie = "sidebar_state=false; path=/";
    // The cookie wins over defaultOpen …
    const second = render(
      <SidebarProvider defaultOpen>
        <Sidebar />
      </SidebarProvider>,
    );
    expect(sidebarState(second.container)).toBe("collapsed");
    second.unmount();
    // … but not over a controlled `open`.
    const controlled = render(
      <SidebarProvider open>
        <Sidebar />
      </SidebarProvider>,
    );
    expect(sidebarState(controlled.container)).toBe("expanded");
  });

  it("uses another cookie, or none", () => {
    setWidth(1280);
    document.cookie = "sidebar_state=false; path=/";
    document.cookie = "nav=false; path=/";
    const none = render(
      <SidebarProvider cookieName={false}>
        <Sidebar />
      </SidebarProvider>,
    );
    expect(sidebarState(none.container)).toBe("expanded");
    const cookie = vi.spyOn(document, "cookie", "set");
    pressShortcut(window);
    expect(sidebarState(none.container)).toBe("collapsed");
    expect(cookie).not.toHaveBeenCalled();
    none.unmount();
    cookie.mockRestore();

    const named = render(
      <SidebarProvider cookieName="nav">
        <Sidebar />
      </SidebarProvider>,
    );
    expect(sidebarState(named.container)).toBe("collapsed");
    pressShortcut(window);
    expect(document.cookie).toContain("nav=true");
    expect(document.cookie).toContain("sidebar_state=false");
  });

  it("starts collapsed in a narrow window with defaultOpen={{ minWidth }}", () => {
    setWidth(900);
    const narrow = render(
      <SidebarProvider defaultOpen={{ minWidth: 1024 }}>
        <Sidebar collapsible="icon" />
      </SidebarProvider>,
    );
    expect(sidebarState(narrow.container)).toBe("collapsed");
    // Toggling wins over the width from then on, and is remembered.
    pressShortcut(window);
    expect(sidebarState(narrow.container)).toBe("expanded");
    narrow.unmount();
    const again = render(
      <SidebarProvider defaultOpen={{ minWidth: 1024 }}>
        <Sidebar collapsible="icon" />
      </SidebarProvider>,
    );
    expect(sidebarState(again.container)).toBe("expanded");
    again.unmount();
    clearCookies();

    setWidth(1280);
    const wide = render(
      <SidebarProvider defaultOpen={{ minWidth: 1024 }}>
        <Sidebar collapsible="icon" />
      </SidebarProvider>,
    );
    expect(sidebarState(wide.container)).toBe("expanded");
  });

  it("renders the trigger's children in place of its icon, and keeps its name", () => {
    setWidth(1280);
    render(
      <SidebarProvider>
        <SidebarTrigger />
        <SidebarTrigger aria-label="Menu, 3 need attention">
          <svg data-testid="menu-icon" />
          <span data-testid="dot" />
        </SidebarTrigger>
      </SidebarProvider>,
    );
    const standard = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(standard.querySelector(".t-icon-swap")).not.toBeNull();
    const custom = screen.getByRole("button", { name: "Menu, 3 need attention" });
    expect(custom.querySelector(".t-icon-swap")).toBeNull();
    expect(custom.contains(screen.getByTestId("menu-icon"))).toBe(true);
    expect(custom.contains(screen.getByTestId("dot"))).toBe(true);
    expect(custom.className).toContain("relative");
    expect(custom.getAttribute("data-state")).toBe("open");
    fireEvent.click(custom);
    expect(custom.getAttribute("data-state")).toBe("closed");
  });

  it("passes className and style to the phone drawer and pads it for the safe area", async () => {
    setWidth(390);
    render(
      <SidebarProvider>
        <Sidebar
          className="app-sidebar"
          style={{ "--sidebar-width": "20rem" } as React.CSSProperties}
        >
          <SidebarContent>Rows</SidebarContent>
        </Sidebar>
        <SidebarTrigger />
      </SidebarProvider>,
    );
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Open sidebar" }));
    });
    const drawer = await screen.findByRole("dialog", { name: "Sidebar" });
    expect(drawer.className).toContain("app-sidebar");
    expect(drawer.className).toContain("bg-sidebar");
    expect(drawer.style.getPropertyValue("--sidebar-width")).toBe("20rem");
    const inner = drawer.querySelector('[data-slot="sidebar-inner"]')!;
    expect(inner.className).toContain("pt-[env(safe-area-inset-top,0px)]");
    expect(inner.className).toContain("pb-[env(safe-area-inset-bottom,0px)]");
    expect(inner.className).toContain("pl-[env(safe-area-inset-left,0px)]");
  });

  it("has 40px rows on touch screens, a scrolling icon rail and badges for every size", () => {
    setWidth(1280);
    const { container } = render(
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>Inbox</SidebarMenuButton>
                <SidebarMenuBadge data-testid="count">12</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg">Runs</SidebarMenuButton>
                <SidebarMenuBadge data-testid="count-dot" collapsed="dot">
                  3
                </SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="sm">Pulls</SidebarMenuButton>
                <SidebarMenuBadge data-testid="dot" variant="dot" />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>,
    );
    const classes = (element: Element) => element.className.split(/\s+/);
    const [row, large, small] = screen.getAllByRole("button");
    expect(classes(row!)).toEqual(expect.arrayContaining(["h-8", "pointer-coarse:h-10"]));
    expect(classes(large!)).toContain("h-12");
    expect(classes(small!)).toEqual(expect.arrayContaining(["h-7", "pointer-coarse:h-9"]));

    const content = container.querySelector('[data-slot="sidebar-content"]')!;
    expect(classes(content)).toContain("overflow-auto");
    expect(classes(content)).toContain("group-data-[collapsible=icon]:overflow-x-hidden");
    expect(classes(content)).not.toContain("group-data-[collapsible=icon]:overflow-hidden");

    const count = screen.getByTestId("count");
    expect(classes(count)).toEqual(
      expect.arrayContaining([
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-3.5",
        "peer-data-[size=sm]/menu-button:top-1",
        "pointer-coarse:peer-data-[size=default]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
      ]),
    );
    const countDot = screen.getByTestId("count-dot");
    expect(classes(countDot)).not.toContain("group-data-[collapsible=icon]:hidden");
    expect(classes(countDot)).toContain("group-data-[collapsible=icon]:size-2");
    const dot = screen.getByTestId("dot");
    expect(dot.getAttribute("data-variant")).toBe("dot");
    expect(classes(dot)).toEqual(expect.arrayContaining(["size-2", "rounded-full"]));
    expect(classes(dot)).not.toContain("group-data-[collapsible=icon]:hidden");
  });
});
