// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Bubble, BubbleContent } from "./bubble.js";

describe("Bubble", () => {
  afterEach(cleanup);

  it("renders its content with the variant and the alignment", () => {
    render(
      <Bubble variant="secondary" align="end">
        <BubbleContent>Ship it</BubbleContent>
      </Bubble>,
    );
    const content = screen.getByText("Ship it");
    expect(content.getAttribute("data-slot")).toBe("bubble-content");
    const bubble = content.parentElement!;
    expect(bubble.getAttribute("data-variant")).toBe("secondary");
    expect(bubble.getAttribute("data-align")).toBe("end");
  });

  it("has a pending variant with a dashed outline, for a message that is not picked up yet", () => {
    render(
      <Bubble variant="pending" align="end">
        <BubbleContent>Queued prompt</BubbleContent>
      </Bubble>,
    );
    const bubble = screen.getByText("Queued prompt").parentElement!;
    expect(bubble.getAttribute("data-variant")).toBe("pending");
    const classes = bubble.className.split(" ");
    expect(classes).toContain("*:data-[slot=bubble-content]:border-dashed");
    expect(classes).toContain("*:data-[slot=bubble-content]:bg-muted/60");
    // Not the filled look of the default variant.
    expect(classes).not.toContain("*:data-[slot=bubble-content]:bg-primary");
  });
});
