// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ResponsivePicker } from "./responsive-picker.js";

function stubViewport(mobile: boolean) {
  vi.stubGlobal("innerWidth", mobile ? 390 : 1280);
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: mobile,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

function Picker(props: Partial<React.ComponentProps<typeof ResponsivePicker>>) {
  return (
    <ResponsivePicker
      trigger={<button type="button">Branch</button>}
      title="Base branch"
      description="The branch the run starts from."
      {...props}
    >
      <label>
        Name <input defaultValue="main" />
      </label>
    </ResponsivePicker>
  );
}

async function open() {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Branch" }));
  });
}

describe("ResponsivePicker", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("opens a popover next to the trigger on wide screens", async () => {
    stubViewport(false);
    render(<Picker className="w-96" />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await open();
    const popup = await screen.findByRole("dialog", { name: "Base branch" });
    expect(popup.getAttribute("data-responsive-picker")).toBe("popover");
    expect(popup.getAttribute("data-slot")).toBe("popover-content");
    expect(popup.className.split(" ")).toContain("w-96");
    expect(screen.getByText("The branch the run starts from.")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Name" })).toBeTruthy();
    // No Done button: a click outside or Escape closes a popover.
    expect(screen.queryByRole("button", { name: "Done" })).toBeNull();
  });

  it("opens a drawer with a Done button on phones", async () => {
    stubViewport(true);
    const onOpenChange = vi.fn();
    render(<Picker onOpenChange={onOpenChange} />);
    await open();
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    const drawer = await screen.findByRole("dialog", { name: "Base branch" });
    expect(drawer.getAttribute("data-responsive-picker")).toBe("drawer");
    expect(
      screen.getByRole("textbox", { name: "Name" }).closest('[data-slot="drawer-body"]'),
    ).not.toBeNull();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Done" }));
    });
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it("leaves the Done button out with doneLabel={false} and takes another label", async () => {
    stubViewport(true);
    const view = render(<Picker doneLabel={false} />);
    await open();
    await screen.findByRole("dialog", { name: "Base branch" });
    expect(screen.queryByRole("button", { name: "Done" })).toBeNull();
    view.unmount();

    render(<Picker doneLabel="Fertig" />);
    await open();
    expect(await screen.findByRole("button", { name: "Fertig" })).toBeTruthy();
  });

  it("can be one layout on every screen, and controlled", async () => {
    stubViewport(false);
    const view = render(<Picker layout="drawer" open={false} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await act(async () => {
      view.rerender(<Picker layout="drawer" open />);
    });
    const drawer = await screen.findByRole("dialog", { name: "Base branch" });
    expect(drawer.getAttribute("data-responsive-picker")).toBe("drawer");
  });
});
