// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemLink,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "./item.js";

describe("Item", () => {
  afterEach(() => cleanup());

  it("renders an item with media, content and actions", () => {
    const { container } = render(
      <ItemGroup>
        <Item variant="outline" size="sm">
          <ItemMedia variant="icon">*</ItemMedia>
          <ItemContent>
            <ItemTitle>Basic item</ItemTitle>
            <ItemDescription>A short description.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button type="button">Action</button>
          </ItemActions>
        </Item>
        <ItemSeparator />
        <Item render={<a href="#next" />}>
          <ItemContent>
            <ItemTitle>Linked item</ItemTitle>
          </ItemContent>
        </Item>
      </ItemGroup>,
    );

    const group = container.querySelector('[data-slot="item-group"]');
    expect(group?.getAttribute("role")).toBe("list");
    const item = container.querySelector('[data-slot="item"]');
    expect(item?.getAttribute("data-variant")).toBe("outline");
    expect(item?.getAttribute("data-size")).toBe("sm");
    expect(item?.className).toContain("border-border");
    expect(screen.getByText("Basic item").getAttribute("data-slot")).toBe("item-title");
    expect(screen.getByText("A short description.").tagName).toBe("P");
    expect(container.querySelector('[data-slot="item-media"]')?.getAttribute("data-variant")).toBe(
      "icon",
    );
    expect(screen.getByRole("button", { name: "Action" })).toBeTruthy();
    expect(container.querySelector('[data-slot="item-separator"]')).not.toBeNull();

    const link = screen.getByRole("link", { name: "Linked item" });
    expect(link.getAttribute("data-slot")).toBe("item");
  });

  it("lets a gap class on the group replace the size-based gap", () => {
    const { container, rerender } = render(
      <ItemGroup>
        <Item size="sm">Row</Item>
      </ItemGroup>,
    );
    const group = () => container.querySelector('[data-slot="item-group"]')!.className.split(" ");
    expect(group()).toEqual(
      expect.arrayContaining([
        "gap-(--item-group-gap)",
        "has-data-[size=sm]:[--item-group-gap:--spacing(2.5)]",
      ]),
    );
    // No class sets `gap` under a `has-*` variant any more, which a plain `gap-0` could not beat.
    expect(group().some((name) => /^has-.*:gap-/.test(name))).toBe(false);
    rerender(
      <ItemGroup className="gap-0.5">
        <Item size="sm">Row</Item>
      </ItemGroup>,
    );
    expect(group()).toContain("gap-0.5");
    expect(group()).not.toContain("gap-(--item-group-gap)");
  });

  it("clamps the title and description unless clamp is false", () => {
    render(
      <Item>
        <ItemContent>
          <ItemTitle>Short</ItemTitle>
          <ItemDescription>Two lines at most.</ItemDescription>
          <ItemTitle clamp={false}>A long title that wraps</ItemTitle>
          <ItemDescription clamp={false}>The whole description.</ItemDescription>
        </ItemContent>
      </Item>,
    );
    expect(screen.getByText("Short").className).toContain("line-clamp-1");
    expect(screen.getByText("Two lines at most.").className).toContain("line-clamp-2");
    const title = screen.getByText("A long title that wraps");
    expect(title.className).not.toContain("line-clamp");
    // Still the flex row it was: `line-clamp-none` would have made it a block.
    expect(title.className.split(" ")).toContain("flex");
    expect(screen.getByText("The whole description.").className).not.toContain("line-clamp");
  });

  it("makes the whole row one link with ItemLink, keeping the actions clickable", () => {
    const onAction = vi.fn();
    const { container } = render(
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>
            <ItemLink href="/runs/12">Run 12</ItemLink>
          </ItemTitle>
          <ItemDescription>Fix the flaky login test</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button type="button" onClick={onAction}>
            Stop
          </button>
        </ItemActions>
      </Item>,
    );
    const item = container.querySelector('[data-slot="item"]')!;
    // The row itself is not a link or a button: it holds one link and one button.
    expect(item.tagName).toBe("DIV");
    expect(screen.getAllByRole("link")).toHaveLength(1);
    const link = screen.getByRole("link", { name: "Run 12" });
    expect(link.getAttribute("data-slot")).toBe("item-link");
    expect(link.getAttribute("href")).toBe("/runs/12");
    expect(link.className.split(" ")).toEqual(
      expect.arrayContaining(["after:absolute", "after:inset-0", "outline-none"]),
    );
    expect(item.className.split(" ")).toEqual(
      expect.arrayContaining([
        "has-data-[slot=item-link]:relative",
        "has-[[data-slot=item-link]:focus-visible]:ring-[3px]",
      ]),
    );
    const actions = container.querySelector('[data-slot="item-actions"]')!;
    expect(actions.className.split(" ")).toEqual(
      expect.arrayContaining([
        "group-has-data-[slot=item-link]/item:relative",
        "group-has-data-[slot=item-link]/item:z-10",
      ]),
    );
    screen.getByRole("button", { name: "Stop" }).click();
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("renders ItemLink as a router link through render", () => {
    render(
      <Item>
        <ItemLink render={<a href="/inbox" data-router="true" />}>Inbox</ItemLink>
      </Item>,
    );
    const link = screen.getByRole("link", { name: "Inbox" });
    expect(link.getAttribute("data-router")).toBe("true");
    expect(link.getAttribute("data-slot")).toBe("item-link");
  });
});
