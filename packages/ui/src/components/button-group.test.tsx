// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "./button.js";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group.js";

describe("ButtonGroup", () => {
  afterEach(cleanup);

  it("groups buttons with text and a separator", () => {
    const { container } = render(
      <ButtonGroup aria-label="Actions">
        <ButtonGroupText>Files</ButtonGroupText>
        <Button>Save</Button>
        <ButtonGroupSeparator />
        <Button>More</Button>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group", { name: "Actions" });
    expect(group.getAttribute("data-slot")).toBe("button-group");
    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByText("Files").getAttribute("data-slot")).toBe("button-group-text");
    const separator = container.querySelector('[data-slot="button-group-separator"]')!;
    expect(separator.getAttribute("data-orientation")).toBe("vertical");
  });

  it("supports the vertical orientation", () => {
    render(
      <ButtonGroup orientation="vertical" aria-label="Stack">
        <Button>Top</Button>
        <Button>Bottom</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Stack" });
    expect(group.getAttribute("data-orientation")).toBe("vertical");
    expect(group.className).toContain("flex-col");
  });

  it("rounds the outer ends fully with shape=pill", () => {
    render(
      <ButtonGroup shape="pill" aria-label="Agent">
        <Button>Claude Code</Button>
        <Button>Opus · High</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Agent" });
    expect(group.getAttribute("data-shape")).toBe("pill");
    const classes = group.className.split(" ");
    expect(classes).toContain("*:data-slot:rounded-l-full");
    expect(classes).toContain("[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-full!");
    // The default end radius is replaced, not stacked; the inner corners stay square.
    expect(classes).not.toContain("[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-md!");
    expect(classes).toContain("*:data-slot:rounded-r-none");
    expect(classes).toContain("[&>[data-slot]~[data-slot]]:rounded-l-none");
  });

  it("keeps the default shape otherwise", () => {
    render(
      <ButtonGroup aria-label="Plain">
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Plain" });
    expect(group.getAttribute("data-shape")).toBe("default");
    expect(group.className).not.toContain("rounded-l-full");
    expect(group.className).toContain("[&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-md!");
  });

  it("rounds the ends of a vertical pill group", () => {
    render(
      <ButtonGroup shape="pill" orientation="vertical" aria-label="Stack">
        <Button>Top</Button>
        <Button>Bottom</Button>
      </ButtonGroup>,
    );
    const classes = screen.getByRole("group", { name: "Stack" }).className.split(" ");
    expect(classes).toContain("*:data-slot:rounded-t-2xl");
    expect(classes).toContain("[&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-2xl!");
    expect(classes).not.toContain("rounded-l-full");
  });
});
