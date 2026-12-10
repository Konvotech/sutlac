// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card.js";

describe("HoverCard", () => {
  afterEach(() => cleanup());

  it("renders the trigger and, when open, the card content", () => {
    render(
      <HoverCard defaultOpen>
        <HoverCardTrigger href="#profile">@sutlac</HoverCardTrigger>
        <HoverCardContent side="top">Shared UI components.</HoverCardContent>
      </HoverCard>,
    );

    const trigger = screen.getByText("@sutlac");
    expect(trigger.getAttribute("data-slot")).toBe("hover-card-trigger");
    expect(trigger.tagName).toBe("A");

    const content = screen.getByText("Shared UI components.");
    expect(content.getAttribute("data-slot")).toBe("hover-card-content");
    expect(content.className).toContain("bg-popover");
  });

  it("renders nothing but the trigger while closed", () => {
    render(
      <HoverCard>
        <HoverCardTrigger href="#profile">@sutlac</HoverCardTrigger>
        <HoverCardContent>Shared UI components.</HoverCardContent>
      </HoverCard>,
    );
    expect(screen.queryByText("Shared UI components.")).toBeNull();
  });
});
