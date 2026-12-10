// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { toast } from "sonner";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "./command.js";
import { Dialog, DialogContent, DialogTitle } from "./dialog.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu.js";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerProvider,
} from "./message-scroller.js";
import { Sheet, SheetContent, SheetTitle } from "./sheet.js";
import { Skeleton } from "./skeleton.js";
import { Toaster } from "./sonner.js";
import { Spinner } from "./spinner.js";

describe("OpenAI icons in shared desktop primitives", () => {
  beforeEach(() => {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    Element.prototype.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
    Element.prototype.getAnimations = vi.fn().mockReturnValue([]);
  });

  afterEach(() => {
    toast.dismiss();
    cleanup();
  });

  it("keeps the shared spinner status contract", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status", { name: "Loading" });
    expect(spinner.tagName.toLowerCase()).toBe("svg");
    expect(spinner.classList).toContain("animate-spin");
    expect(spinner.classList).toContain("motion-reduce:animate-none");

    const { container } = render(<Skeleton />);
    expect(container.firstElementChild?.classList).toContain("motion-reduce:animate-none");
  });

  it("uses OpenAI SVGs in dialog and sheet close controls", () => {
    render(
      <>
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Dialog example</DialogTitle>
          </DialogContent>
        </Dialog>
        <Sheet defaultOpen>
          <SheetContent>
            <SheetTitle>Sheet example</SheetTitle>
          </SheetContent>
        </Sheet>
      </>,
    );

    const closeButtons = document.querySelectorAll(
      "[data-slot='dialog-close'], [data-slot='sheet-close']",
    );
    expect(closeButtons).toHaveLength(2);
    expect(
      [...closeButtons].every((button) => button.querySelector("svg[aria-hidden='true']")),
    ).toBe(true);
    for (const slot of ["dialog-overlay", "dialog-content"]) {
      expect(document.querySelector(`[data-slot='${slot}']`)?.classList).toContain(
        "motion-reduce:animate-none",
      );
    }
    for (const slot of ["sheet-overlay", "sheet-content"]) {
      expect(document.querySelector(`[data-slot='${slot}']`)?.classList).toContain(
        "motion-reduce:transition-none",
      );
    }
  });

  it("uses distinct icons for message-scroller direction", () => {
    const view = render(
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerButton direction="start" />
          <MessageScrollerButton direction="end" />
        </MessageScroller>
      </MessageScrollerProvider>,
    );

    expect(view.container.querySelector("[data-icon-state='start']")).toBeTruthy();
    expect(view.container.querySelector("[data-icon-state='end']")).toBeTruthy();
    for (const button of view.container.querySelectorAll("[data-slot='message-scroller-button']")) {
      expect(button.classList).toContain("motion-reduce:transition-none");
    }
  });

  it("renders command selection and dropdown indicator icons", () => {
    render(
      <>
        <Command>
          <CommandInput placeholder="Search" />
          <CommandList>
            <CommandGroup>
              <CommandItem value="selected">Selected</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
        <DropdownMenu defaultOpen>
          <DropdownMenuTrigger>Menu</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuCheckboxItem checked>Checked</DropdownMenuCheckboxItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
              </DropdownMenuSub>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </>,
    );

    expect(
      document.querySelector("[data-slot='command-input-wrapper'] svg[aria-hidden='true']"),
    ).toBeTruthy();
    expect(
      document.querySelector("[data-slot='command-item'] svg[aria-hidden='true']"),
    ).toBeTruthy();
    expect(
      document.querySelector(
        "[data-slot='dropdown-menu-checkbox-item-indicator'] svg[aria-hidden='true']",
      ),
    ).toBeTruthy();
    expect(
      document.querySelector("[data-slot='dropdown-menu-sub-trigger'] svg[aria-hidden='true']"),
    ).toBeTruthy();
    expect(document.querySelector("[data-slot='dropdown-menu-content']")?.classList).toContain(
      "motion-reduce:animate-none",
    );
  });

  it("provides all OpenAI toast status icons", async () => {
    render(<Toaster theme="light" visibleToasts={5} />);

    toast.success("Success");
    toast.info("Info");
    toast.warning("Warning");
    toast.error("Error");
    toast.loading("Loading");

    expect(await screen.findByText("Success")).toBeTruthy();
    for (const state of ["success", "info", "warning", "error", "loading"]) {
      expect(document.querySelector(`[data-toast-icon='${state}']`)).toBeTruthy();
    }
    expect(document.querySelector("[data-toast-icon='loading']")?.classList).toContain(
      "motion-reduce:animate-none",
    );
  });
});
