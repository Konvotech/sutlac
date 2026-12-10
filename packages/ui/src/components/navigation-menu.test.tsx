// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./navigation-menu.js";

describe("NavigationMenu", () => {
  afterEach(cleanup);

  it("renders the triggers and top-level links in a navigation landmark", () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="start">
            <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/docs">Introduction</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/docs" className={navigationMenuTriggerStyle()}>
              Documentation
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );

    const nav = screen.getByRole("navigation");
    expect(nav.dataset.slot).toBe("navigation-menu");

    const trigger = screen.getByRole("button", { name: "Getting started" });
    expect(trigger.dataset.slot).toBe("navigation-menu-trigger");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.querySelector("svg")).not.toBeNull();

    const link = screen.getByRole("link", { name: "Documentation" });
    expect(link.dataset.slot).toBe("navigation-menu-link");
    expect(link.className).toContain("group/navigation-menu-trigger");
    // Closed content is not rendered.
    expect(screen.queryByRole("link", { name: "Introduction" })).toBeNull();
  });
});
