// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Button } from "./button.js";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip.js";

/** A tap: touch pointer events, then the click browsers send after them. */
async function tap(element: Element) {
  await act(async () => {
    fireEvent.pointerDown(element, { pointerType: "touch" });
    fireEvent.pointerUp(element, { pointerType: "touch" });
    fireEvent.click(element);
    vi.runAllTimers();
  });
}

const tooltip = () => document.querySelector('[data-slot="tooltip-content"]');

describe("Tooltip", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("opens on hover and focus as before", async () => {
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<Button />}>Save</TooltipTrigger>
          <TooltipContent>Save the file</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    expect(tooltip()).toBeNull();
    await act(async () => {
      screen.getByRole("button", { name: "Save" }).focus();
      vi.runAllTimers();
    });
    expect(tooltip()?.textContent).toBe("Save the file");
  });

  it("works on a disabled button that stays focusable", async () => {
    const onClick = vi.fn();
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<Button disabled focusableWhenDisabled onClick={onClick} />}>
            Merge
          </TooltipTrigger>
          <TooltipContent>Checks are still running</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    const button = screen.getByRole("button", { name: "Merge" });
    // Not the `disabled` attribute, which would stop hover, focus and tap events.
    expect(button.hasAttribute("disabled")).toBe(false);
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(button.className).toContain("aria-disabled:opacity-50");
    await act(async () => {
      button.focus();
      vi.runAllTimers();
    });
    expect(tooltip()?.textContent).toBe("Checks are still running");
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("opens on a tap on a disabled button, and closes on the next tap", async () => {
    const onOpenChange = vi.fn();
    render(
      <TooltipProvider>
        <Tooltip onOpenChange={onOpenChange}>
          <TooltipTrigger render={<Button disabled focusableWhenDisabled />}>Merge</TooltipTrigger>
          <TooltipContent>Checks are still running</TooltipContent>
        </Tooltip>
        <p>Elsewhere</p>
      </TooltipProvider>,
    );
    const button = screen.getByRole("button", { name: "Merge" });
    await tap(button);
    expect(tooltip()?.textContent).toBe("Checks are still running");
    expect(onOpenChange).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ reason: "none" }),
    );
    await tap(button);
    expect(tooltip()).toBeNull();
    await tap(button);
    expect(tooltip()).not.toBeNull();
    await act(async () => {
      fireEvent.pointerDown(screen.getByText("Elsewhere"), { pointerType: "touch" });
      vi.runAllTimers();
    });
    expect(tooltip()).toBeNull();
    expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.anything());
  });

  it("opens on a tap on a wrapper around a disabled button and on plain content", async () => {
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<span tabIndex={0} data-testid="wrapper" />}>
            <Button disabled>Deploy</Button>
          </TooltipTrigger>
          <TooltipContent>Nothing to deploy</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    await tap(screen.getByTestId("wrapper"));
    expect(tooltip()?.textContent).toBe("Nothing to deploy");
  });

  it("leaves a tap on an enabled button to the button, unless openOnTap is set", async () => {
    const onClick = vi.fn();
    const view = render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<Button onClick={onClick} />}>Save</TooltipTrigger>
          <TooltipContent>Save the file</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    await tap(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(tooltip()).toBeNull();
    view.unmount();

    render(
      <TooltipProvider>
        <Tooltip openOnTap>
          <TooltipTrigger render={<Button />}>Save</TooltipTrigger>
          <TooltipContent>Save the file</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    await tap(screen.getByRole("button", { name: "Save" }));
    expect(tooltip()?.textContent).toBe("Save the file");
  });

  it("never opens on a tap with openOnTap={false}, also from the provider", async () => {
    render(
      <TooltipProvider openOnTap={false}>
        <Tooltip>
          <TooltipTrigger render={<span data-testid="info" />}>i</TooltipTrigger>
          <TooltipContent>More</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    await tap(screen.getByTestId("info"));
    expect(tooltip()).toBeNull();
  });

  it("ignores mouse clicks: a mouse has hover", async () => {
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<span data-testid="info" />}>i</TooltipTrigger>
          <TooltipContent>More</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    const info = screen.getByTestId("info");
    await act(async () => {
      fireEvent.pointerUp(info, { pointerType: "mouse" });
      vi.runAllTimers();
    });
    expect(tooltip()).toBeNull();
  });
});
