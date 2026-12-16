// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";

import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./combobox.js";
import { Command, CommandItem, CommandList } from "./command.js";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./context-menu.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu.js";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./menubar.js";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select.js";

// The scrollable popups are portaled to <body>. Without `overscroll-behavior: contain`, scrolling
// past the end of the list scrolls the page behind it (iOS scroll chaining), which apps that lock
// the page to stop rubber-banding had to patch locally.
function scrollContainer(slot: string) {
  const element = document.querySelector(`[data-slot="${slot}"]`);
  expect(element, slot).not.toBeNull();
  return element!;
}

function expectContained(slot: string) {
  const { classList } = scrollContainer(slot);
  expect(classList.contains("overscroll-contain"), slot).toBe(true);
  expect(classList.contains("overflow-y-auto"), slot).toBe(true);
}

describe("scrollable popups contain overscroll", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("dropdown menu content and sub-content", async () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>One</DropdownMenuItem>
          <DropdownMenuSub defaultOpen>
            <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Two</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    await screen.findByText("Two");
    expectContained("dropdown-menu-content");
    expectContained("dropdown-menu-sub-content");
  });

  it("context menu content and sub-content", async () => {
    render(
      <ContextMenu defaultOpen>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>One</ContextMenuItem>
          <ContextMenuSub defaultOpen>
            <ContextMenuSubTrigger>More</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Two</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>,
    );
    await screen.findByText("Two");
    expectContained("context-menu-content");
    expectContained("context-menu-sub-content");
  });

  it("menubar content and sub-content", async () => {
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>One</MenubarItem>
            <MenubarSub defaultOpen>
              <MenubarSubTrigger>More</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>Two</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>,
    );
    await act(async () => {
      fireEvent.click(screen.getByRole("menuitem", { name: "File" }));
    });
    await screen.findByText("Two");
    expectContained("menubar-content");
    expectContained("menubar-sub-content");
  });

  it("select content", async () => {
    render(
      <Select defaultOpen defaultValue="a">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">Apple</SelectItem>
          <SelectItem value="b">Banana</SelectItem>
        </SelectContent>
      </Select>,
    );
    await screen.findByText("Banana");
    // The popup scrolls when it is not aligned with the trigger.
    expectContained("select-content");
    // Aligned with the trigger, the listbox inside scrolls (Base UI gives it `overflow-y: auto`),
    // so it has to contain the overscroll too: the popup's class does not reach it.
    const list = scrollContainer("select-list");
    expect(list.getAttribute("role")).toBe("listbox");
    expect(list.classList.contains("overscroll-contain")).toBe(true);
  });

  it("combobox list", async () => {
    render(
      <Combobox items={["Apple", "Banana"]} defaultOpen>
        <ComboboxInput placeholder="Fruit" />
        <ComboboxContent>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>,
    );
    await screen.findByText("Banana");
    expectContained("combobox-list");
  });

  it("command list", () => {
    // cmdk measures the list and scrolls the selected item into view, which jsdom lacks.
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    const { scrollIntoView } = Element.prototype;
    Element.prototype.scrollIntoView = vi.fn();
    onTestFinished(() => {
      Element.prototype.scrollIntoView = scrollIntoView;
    });
    render(
      <Command>
        <CommandList>
          <CommandItem>One</CommandItem>
        </CommandList>
      </Command>,
    );
    expectContained("command-list");
  });
});
