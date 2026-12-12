// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "./trace.js";

describe("Trace", () => {
  afterEach(cleanup);

  it("renders lines with status and expands a collapsible step", () => {
    const { container } = render(
      <Trace>
        <TraceLine status="error">
          <TraceIcon>!</TraceIcon>
          <TraceTitle>npm test failed</TraceTitle>
          <TraceDescription>exit 1</TraceDescription>
        </TraceLine>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceTitle>Read 3 files</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>src/components/button.tsx</TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>,
    );

    expect(container.querySelector('[data-slot="trace"]')).not.toBeNull();
    const failed = screen.getByText("npm test failed");
    expect(failed.dataset.slot).toBe("trace-title");
    expect(failed.closest('[data-slot="trace-line"]')?.getAttribute("data-status")).toBe("error");
    expect(screen.getByText("exit 1").dataset.slot).toBe("trace-description");
    expect(screen.getByText("!").getAttribute("aria-hidden")).toBe("true");

    const trigger = screen.getByRole("button", { name: "Read 3 files" });
    expect(trigger.dataset.slot).toBe("trace-collapsible-trigger");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("src/components/button.tsx")).toBeNull();

    fireEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("src/components/button.tsx").dataset.slot).toBe(
      "trace-collapsible-content-inner",
    );
  });

  it('sets its lines a size smaller with size="sm"', () => {
    const { container, rerender } = render(
      <Trace>
        <TraceLine>
          <TraceIcon>i</TraceIcon>
          <TraceTitle>Read 3 files</TraceTitle>
        </TraceLine>
      </Trace>,
    );
    const trace = container.querySelector<HTMLElement>('[data-slot="trace"]')!;
    expect(trace.dataset.size).toBe("default");

    rerender(
      <Trace size="sm">
        <TraceLine>
          <TraceIcon>i</TraceIcon>
          <TraceTitle>Read 3 files</TraceTitle>
        </TraceLine>
      </Trace>,
    );
    expect(trace.dataset.size).toBe("sm");
    expect(trace.className.split(" ")).toContain("group/trace");
    const line = container.querySelector('[data-slot="trace-line"]')!;
    expect(line.className.split(" ")).toContain("group-data-[size=sm]/trace:text-xs");
    const icon = container.querySelector('[data-slot="trace-icon"]')!;
    expect(icon.className.split(" ")).toContain("group-data-[size=sm]/trace:size-3.5");
  });
});
