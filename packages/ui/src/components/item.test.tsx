// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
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
});
