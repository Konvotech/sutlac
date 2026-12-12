// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it } from "vitest";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu.js";

function Filters({ closeOnClick }: { closeOnClick?: boolean }) {
  const [mine, setMine] = React.useState(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Filters</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem
          checked={mine}
          onCheckedChange={setMine}
          {...(closeOnClick === undefined ? {} : { closeOnClick })}
        >
          Only mine
        </DropdownMenuCheckboxItem>
        <DropdownMenuItem>Reset</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

async function open() {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Filters" }));
  });
  return screen.findByRole("menuitemcheckbox", { name: "Only mine" });
}

describe("DropdownMenu", () => {
  afterEach(cleanup);

  it("opens from its trigger and lists the items", async () => {
    render(<Filters />);
    expect(screen.queryByRole("menu")).toBeNull();
    const item = await open();
    expect(item.getAttribute("data-slot")).toBe("dropdown-menu-checkbox-item");
    expect(screen.getByRole("menuitem", { name: "Reset" })).toBeTruthy();
  });

  it("keeps the menu open when a checkbox item is toggled, so several can be set", async () => {
    render(<Filters />);
    const item = await open();
    expect(item.getAttribute("aria-checked")).toBe("false");
    await act(async () => {
      fireEvent.click(item);
    });
    expect(item.getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("menu")).toBeTruthy();
  });

  it("closes on a checkbox item with closeOnClick, for a switch that acts at once", async () => {
    render(<Filters closeOnClick />);
    const item = await open();
    await act(async () => {
      fireEvent.click(item);
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(screen.queryByRole("menu")).toBeNull();
    // The change still went through.
    await open();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Only mine" }).getAttribute("aria-checked"),
    ).toBe("true");
  });
});
