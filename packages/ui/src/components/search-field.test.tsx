// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SearchField } from "./search-field.js";

describe("SearchField", () => {
  afterEach(cleanup);

  it("is a search landmark with a named search input", () => {
    render(<SearchField placeholder="Search runs…" />);
    const landmark = screen.getByRole("search");
    expect(landmark.dataset.slot).toBe("search-field");
    // Not a form: it can sit inside one.
    expect(landmark.tagName).toBe("DIV");
    const input = screen.getByRole("searchbox", { name: "Search" }) as HTMLInputElement;
    expect(input.type).toBe("search");
    expect(input.getAttribute("enterkeyhint")).toBe("search");
    expect(input.placeholder).toBe("Search runs…");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("drops its own landmark with landmark={false}, inside a filter bar that is one", () => {
    const { container } = render(
      <div role="search" aria-label="Filter members">
        <SearchField landmark={false} label="Search members" defaultValue="ada" />
        <select aria-label="Role" />
      </div>,
    );
    expect(screen.getAllByRole("search")).toHaveLength(1);
    expect(screen.getByRole("search", { name: "Filter members" })).toBeTruthy();
    const field = container.querySelector<HTMLElement>('[data-slot="search-field"]')!;
    expect(field.hasAttribute("role")).toBe(false);
    expect(screen.getByRole("searchbox", { name: "Search members" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Clear search" })).toBeTruthy();
  });

  it("holds its own text, reports changes, and clears with the button", () => {
    const onValueChange = vi.fn();
    const onClear = vi.fn();
    render(<SearchField defaultValue="log" onValueChange={onValueChange} onClear={onClear} />);
    const input = screen.getByRole("searchbox") as HTMLInputElement;
    expect(input.value).toBe("log");

    fireEvent.change(input, { target: { value: "login" } });
    expect(onValueChange).toHaveBeenLastCalledWith("login");
    expect(input.value).toBe("login");

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(input.value).toBe("");
    // The focus goes back to the field, and the button is gone with the text.
    expect(document.activeElement).toBe(input);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("follows a value the parent holds", () => {
    function Controlled() {
      const [value, setValue] = React.useState("abc");
      return (
        <>
          <SearchField value={value} onValueChange={setValue} label="Search chats" />
          <button onClick={() => setValue("")}>Reset</button>
        </>
      );
    }
    render(<Controlled />);
    const input = screen.getByRole("searchbox", { name: "Search chats" }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "abcd" } });
    expect(input.value).toBe("abcd");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(input.value).toBe("");
  });

  it("submits the text on Enter and lets go of the focus", () => {
    const onSubmit = vi.fn();
    const onKeyDown = vi.fn();
    render(<SearchField defaultValue="deploy" onSubmit={onSubmit} onKeyDown={onKeyDown} />);
    const input = screen.getByRole("searchbox");
    input.focus();
    fireEvent.keyDown(input, { key: "a" });
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSubmit).toHaveBeenCalledWith("deploy");
    expect(onKeyDown).toHaveBeenCalledTimes(2);
    expect(document.activeElement).not.toBe(input);
  });

  it("leaves Enter alone without onSubmit, so a form around it still submits", () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <SearchField defaultValue="deploy" />
      </form>,
    );
    const input = screen.getByRole("searchbox");
    expect(fireEvent.keyDown(input, { key: "Enter" })).toBe(true);
  });

  it("shows a spinner while loading, hands out the input ref, and has no clear button when disabled", () => {
    const ref = React.createRef<HTMLInputElement>();
    const view = render(<SearchField ref={ref} defaultValue="x" loading clearLabel="Leeren" />);
    expect(ref.current).toBe(screen.getByRole("searchbox"));
    expect(view.container.querySelector('[data-slot="search-field-loading"]')).not.toBeNull();
    expect(screen.getByRole("button", { name: "Leeren" })).toBeTruthy();

    view.rerender(<SearchField ref={ref} defaultValue="x" disabled />);
    expect((screen.getByRole("searchbox") as HTMLInputElement).disabled).toBe(true);
    expect(screen.queryByRole("button")).toBeNull();
    expect(view.container.querySelector('[data-slot="search-field-loading"]')).toBeNull();
  });
});
