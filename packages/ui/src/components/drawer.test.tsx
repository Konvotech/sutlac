// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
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

  it("pads the footer and a last body for the safe area of a bottom drawer", () => {
    render(
      <Drawer open>
        <DrawerContent>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerBody>Rows</DrawerBody>
          <DrawerFooter>Done</DrawerFooter>
        </DrawerContent>
      </Drawer>,
    );
    const footer = screen.getByText("Done");
    expect(footer.getAttribute("data-slot")).toBe("drawer-footer");
    expect(footer.className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        "p-4",
        "group-data-[swipe-direction=down]/drawer-popup:pb-[max(--spacing(4),env(safe-area-inset-bottom,0px))]",
      ]),
    );
    const body = screen.getByText("Rows");
    expect(body.getAttribute("data-slot")).toBe("drawer-body");
    expect(body.className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        "min-h-0",
        "flex-1",
        "overflow-y-auto",
        "overscroll-contain",
        "group-data-[swipe-direction=down]/drawer-popup:last:pb-[max(--spacing(4),env(safe-area-inset-bottom,0px))]",
      ]),
    );
    expect(screen.getByRole("dialog").getAttribute("data-swipe-direction")).toBe("down");
  });

  it("fits the content to the visible snap point with fitSnapPoint", () => {
    const view = render(
      <Drawer open snapPoints={[0.6, 0.95]}>
        <DrawerContent fitSnapPoint>
          <DrawerTitle>Details</DrawerTitle>
          <DrawerBody>Rows</DrawerBody>
        </DrawerContent>
      </Drawer>,
    );
    const popup = screen.getByRole("dialog");
    expect(popup.hasAttribute("data-fit-snap-point")).toBe(true);
    // Base UI sets the offset on the popup; the padding takes the off-screen part away.
    expect(popup.style.getPropertyValue("--drawer-snap-point-offset")).toMatch(/px$/);
    expect(popup.className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        "data-[swipe-direction=down]:pb-(--drawer-snap-point-offset,0px)",
        "transition-[transform,height,opacity,filter,padding]",
      ]),
    );
    expect(popup.className).not.toContain("transition-[transform,height,opacity,filter] ");
    view.unmount();

    // Without snap points, or without the prop, nothing changes.
    render(
      <>
        <Drawer open>
          <DrawerContent fitSnapPoint>
            <DrawerTitle>Plain</DrawerTitle>
          </DrawerContent>
        </Drawer>
        <Drawer open snapPoints={[0.5, 1]}>
          <DrawerContent>
            <DrawerTitle>Snapping</DrawerTitle>
          </DrawerContent>
        </Drawer>
      </>,
    );
    for (const dialog of screen.getAllByRole("dialog", { hidden: true })) {
      expect(dialog.hasAttribute("data-fit-snap-point")).toBe(false);
      expect(dialog.className).not.toContain("pb-(--drawer-snap-point-offset");
    }
  });
});
