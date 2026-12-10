// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "./menubar.js";

describe("Menubar", () => {
  afterEach(() => cleanup());

  it("renders a menubar whose menus open with their items", async () => {
    const onClick = vi.fn();
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={onClick}>
              New tab <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarCheckboxItem defaultChecked>Show full URLs</MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>,
    );

    const menubar = screen.getByRole("menubar");
    expect(menubar.getAttribute("data-slot")).toBe("menubar");
    const file = screen.getByRole("menuitem", { name: "File" });
    expect(file.getAttribute("data-slot")).toBe("menubar-trigger");
    expect(screen.getByRole("menuitem", { name: "Edit" })).toBeTruthy();

    await act(async () => {
      fireEvent.click(file);
    });

    const item = await screen.findByRole("menuitem", { name: /New tab/ });
    expect(item.getAttribute("data-slot")).toBe("menubar-item");
    expect(screen.getByText("⌘T").getAttribute("data-slot")).toBe("menubar-shortcut");
    const checkbox = screen.getByRole("menuitemcheckbox", { name: "Show full URLs" });
    expect(checkbox.getAttribute("aria-checked")).toBe("true");

    await act(async () => {
      fireEvent.click(item);
    });
    expect(onClick).toHaveBeenCalled();
  });
});
