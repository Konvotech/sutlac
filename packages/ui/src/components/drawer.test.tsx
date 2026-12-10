// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer.js";

describe("Drawer", () => {
  afterEach(() => cleanup());

  it("opens a dialog with title, description and swipe direction", async () => {
    render(
      <Drawer swipeDirection="right" showSwipeHandle>
        <DrawerTrigger>Open drawer</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Move goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>
          <DrawerClose>Cancel</DrawerClose>
        </DrawerContent>
      </Drawer>,
    );

    expect(screen.queryByRole("dialog")).toBeNull();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Open drawer" }));
    });

    const dialog = await screen.findByRole("dialog", { name: "Move goal" });
    expect(dialog.getAttribute("data-slot")).toBe("drawer-popup");
    expect(dialog.getAttribute("data-swipe-axis")).toBe("x");
    expect(screen.getByText("Set your daily activity goal.").getAttribute("data-slot")).toBe(
      "drawer-description",
    );
    expect(document.querySelector('[data-slot="drawer-overlay"]')).not.toBeNull();
    expect(document.querySelector('[data-slot="drawer-swipe-handle"]')).not.toBeNull();
  });
});
