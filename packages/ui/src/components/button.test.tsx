// @vitest-environment jsdom
import * as React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Button } from "./button.js";

/** Stands in for a router's Link: an anchor that takes `to`. */
const RouterLink = React.forwardRef<HTMLAnchorElement, React.ComponentProps<"a"> & { to: string }>(
  ({ to, ...props }, ref) => <a ref={ref} href={to} {...props} />,
);
RouterLink.displayName = "RouterLink";

describe("Button", () => {
  afterEach(cleanup);

  it("is a native button by default", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
    expect(button.hasAttribute("role")).toBe(false);
  });

  it("stays a link when rendered as an anchor", () => {
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <Button nativeButton={false} render={<a href="/docs" />} onClick={onClick}>
        Docs
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link.hasAttribute("role")).toBe(false);
    expect(link.getAttribute("href")).toBe("/docs");
    expect(link.getAttribute("data-slot")).toBe("button");
    expect(link.className).toContain("bg-primary");
    expect(screen.queryByRole("button")).toBeNull();
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("stays a link when rendered as a router link (an element with `to` or `href`)", () => {
    render(
      <>
        <Button nativeButton={false} variant="outline" render={<RouterLink to="/inbox" />}>
          Inbox
        </Button>
        <Button nativeButton={false} render={<RouterLink to="" href="/next" />}>
          Next
        </Button>
      </>,
    );
    const link = screen.getByRole("link", { name: "Inbox" });
    expect(link.hasAttribute("role")).toBe(false);
    expect(link.getAttribute("href")).toBe("/inbox");
    expect(screen.getByRole("link", { name: "Next" })).toBeTruthy();
  });

  it("keeps role=button on other non-native elements, and an explicit role", () => {
    render(
      <>
        <Button nativeButton={false} render={<div />}>
          Div
        </Button>
        <Button nativeButton={false} render={<a href="/menu" />} role="menuitem">
          Item
        </Button>
      </>,
    );
    expect(screen.getByRole("button", { name: "Div" }).tagName).toBe("DIV");
    expect(screen.getByRole("menuitem", { name: "Item" }).tagName).toBe("A");
  });

  it("has a link variant and an inline size for links in text", () => {
    render(
      <Button nativeButton={false} variant="link" size="inline" render={<a href="/pr/12" />}>
        #12
      </Button>,
    );
    const classes = screen.getByRole("link", { name: "#12" }).className.split(/\s+/);
    expect(classes).toEqual(
      expect.arrayContaining(["text-primary", "hover:underline", "h-auto", "p-0"]),
    );
    expect(classes).not.toContain("h-9");
    expect(classes).not.toContain("px-2.5");
  });
});
