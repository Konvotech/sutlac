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

  it("stays open when the click that follows the tap comes after the tooltip opened", async () => {
    // Chromium sends the click after `pointerup` as a separate task: on a fast device the open is
    // already committed by then, and Base UI closes a tooltip on a click on its trigger.
    const onOpenChange = vi.fn();
    render(
      <TooltipProvider>
        <Tooltip onOpenChange={onOpenChange}>
          <TooltipTrigger render={<span tabIndex={0} data-testid="info" />}>i</TooltipTrigger>
          <TooltipContent>Billed monthly</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    const info = screen.getByTestId("info");
    for (let round = 0; round < 3; round++) {
      // The tooltip is shown (this act commits) before the click arrives.
      await act(async () => {
        fireEvent.pointerDown(info, { pointerType: "touch" });
        fireEvent.pointerUp(info, { pointerType: "touch" });
        vi.advanceTimersByTime(50);
      });
      expect(tooltip()?.textContent).toBe("Billed monthly");
      await act(async () => {
        fireEvent.mouseDown(info);
        fireEvent.mouseUp(info);
        fireEvent.click(info);
        vi.runAllTimers();
      });
      expect(tooltip()?.textContent, `round ${round}`).toBe("Billed monthly");
      expect(onOpenChange).not.toHaveBeenCalledWith(false, expect.anything());
      // Another tap closes it, whichever order its click comes in.
      await act(async () => {
        fireEvent.pointerDown(info, { pointerType: "touch" });
        fireEvent.pointerUp(info, { pointerType: "touch" });
        vi.runAllTimers();
        fireEvent.click(info);
        vi.runAllTimers();
      });
      expect(tooltip()).toBeNull();
      onOpenChange.mockClear();
    }
  });

  it("keeps a tap-opened tooltip open on a late click, and a later click closes it", async () => {
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<span tabIndex={0} data-testid="info" />}>i</TooltipTrigger>
          <TooltipContent>Billed monthly</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    const info = screen.getByTestId("info");
    await act(async () => {
      fireEvent.pointerDown(info, { pointerType: "touch" });
      fireEvent.pointerUp(info, { pointerType: "touch" });
    });
    // A page that still waits for a double tap sends the click about 300ms later.
    await act(async () => {
      vi.advanceTimersByTime(350);
    });
    expect(tooltip()).not.toBeNull();
    await act(async () => {
      fireEvent.click(info);
      vi.runAllTimers();
    });
    expect(tooltip()).not.toBeNull();
    // A click that is not the tail of a tap (a mouse, a keyboard) closes it as before.
    await act(async () => {
      fireEvent.click(info);
      vi.runAllTimers();
    });
    expect(tooltip()).toBeNull();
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

  it("leaves a tap inside a link, button or interactive role to it, unless openOnTap is set", async () => {
    const onRowClick = vi.fn();
    render(
      <TooltipProvider>
        <a href="#run-1">
          Run 1
          <Tooltip>
            <TooltipTrigger render={<span data-testid="in-link" />}>i</TooltipTrigger>
            <TooltipContent>In a link</TooltipContent>
          </Tooltip>
        </a>
        <div role="option" aria-selected="false">
          Option
          <Tooltip>
            <TooltipTrigger render={<span data-testid="in-option" />}>i</TooltipTrigger>
            <TooltipContent>In an option</TooltipContent>
          </Tooltip>
        </div>
        <div role="button" tabIndex={0} aria-disabled="true">
          Disabled action
          <Tooltip>
            <TooltipTrigger render={<span data-testid="in-disabled" />}>i</TooltipTrigger>
            <TooltipContent>In a disabled action</TooltipContent>
          </Tooltip>
        </div>
        <table>
          <tbody>
            <tr role="link" onClick={onRowClick}>
              <td>
                <Tooltip openOnTap>
                  <TooltipTrigger render={<span data-testid="in-row" />}>i</TooltipTrigger>
                  <TooltipContent>Forced</TooltipContent>
                </Tooltip>
              </td>
            </tr>
          </tbody>
        </table>
      </TooltipProvider>,
    );
    await tap(screen.getByTestId("in-link"));
    expect(tooltip()).toBeNull();
    await tap(screen.getByTestId("in-option"));
    expect(tooltip()).toBeNull();
    // A disabled ancestor does nothing on a tap, so the tooltip may say why.
    await tap(screen.getByTestId("in-disabled"));
    expect(tooltip()?.textContent).toBe("In a disabled action");
    await tap(document.body);
    expect(tooltip()).toBeNull();
    await tap(screen.getByTestId("in-row"));
    expect(tooltip()?.textContent).toBe("Forced");
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it("stays open when no click follows the tap, and closes on the next one", async () => {
    // A finger on a `disabled` button: pointer events reach the wrapper, the click never comes.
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
    const wrapper = screen.getByTestId("wrapper");
    const touch = async () => {
      await act(async () => {
        fireEvent.pointerDown(wrapper, { pointerType: "touch" });
        fireEvent.pointerUp(wrapper, { pointerType: "touch" });
      });
      await act(async () => {
        vi.advanceTimersByTime(2000);
      });
    };
    await touch();
    expect(tooltip()?.textContent).toBe("Nothing to deploy");
    await touch();
    expect(tooltip()).toBeNull();
    await touch();
    expect(tooltip()).not.toBeNull();
    // Once the wait for the tap's click is over, a click on the trigger closes it as before.
    await act(async () => {
      fireEvent.click(wrapper);
      vi.runAllTimers();
    });
    expect(tooltip()).toBeNull();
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
