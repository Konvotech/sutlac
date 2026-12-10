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
});
