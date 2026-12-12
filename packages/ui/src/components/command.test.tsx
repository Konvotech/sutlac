// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command.js";

function Palette(props: Partial<React.ComponentProps<typeof CommandDialog>>) {
  return (
    <CommandDialog title="Go to" description="Search chats and pages" {...props}>
      <CommandInput placeholder="Search" />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem value="inbox">Inbox</CommandItem>
          <CommandItem value="settings">Settings</CommandItem>
          <CommandItem value="pull requests">Pull requests</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

const items = () => screen.queryAllByRole("option").map((item) => item.textContent);

describe("CommandDialog", () => {
  beforeAll(() => {
    // cmdk scrolls the selected item into view and observes the list's height.
    Element.prototype.scrollIntoView = vi.fn();
    globalThis.ResizeObserver ??= class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  });
  afterEach(cleanup);

  it("renders nothing in the page while it is closed", () => {
    const { baseElement } = render(<Palette open={false} />);
    expect(screen.queryByText("Go to")).toBeNull();
    expect(screen.queryByText("Search chats and pages")).toBeNull();
    expect(baseElement.querySelector('[data-slot="dialog-header"]')).toBeNull();
    expect(baseElement.textContent).toBe("");
  });

  it("names the open dialog with the hidden title and description inside the popup", () => {
    render(<Palette open />);
    const dialog = screen.getByRole("dialog", { name: "Go to" });
    const title = screen.getByText("Go to", { selector: '[data-slot="dialog-title"]' });
    expect(dialog.contains(title)).toBe(true);
    expect(title.closest('[data-slot="dialog-header"]')!.className).toContain("sr-only");
    expect(dialog.getAttribute("aria-describedby")).toBe(
      screen.getByText("Search chats and pages").id,
    );
  });

  it("filters with cmdk by default", () => {
    render(<Palette open />);
    fireEvent.change(screen.getByPlaceholderText("Search"), { target: { value: "inb" } });
    expect(items()).toEqual(["Inbox"]);
  });

  it("leaves matching and order to the app with shouldFilter={false}", () => {
    render(<Palette open shouldFilter={false} />);
    fireEvent.change(screen.getByPlaceholderText("Search"), { target: { value: "sett" } });
    expect(items()).toEqual(["Inbox", "Settings", "Pull requests"]);
  });

  it("passes filter, loop, value and other Command props through", () => {
    const filter = vi.fn((value: string, search: string) => (value.startsWith(search) ? 1 : 0));
    const onValueChange = vi.fn();
    render(
      <Palette
        open
        filter={filter}
        loop
        value="settings"
        onValueChange={onValueChange}
        commandProps={{ id: "palette", vimBindings: false }}
      />,
    );
    const input = screen.getByPlaceholderText("Search");
    expect(input.closest("[cmdk-root]")!.id).toBe("palette");
    expect(screen.getByRole("option", { name: "Settings" }).getAttribute("aria-selected")).toBe(
      "true",
    );
    fireEvent.change(input, { target: { value: "pull" } });
    expect(filter).toHaveBeenCalled();
    expect(items()).toEqual(["Pull requests"]);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(onValueChange).toHaveBeenCalled();
  });
});
