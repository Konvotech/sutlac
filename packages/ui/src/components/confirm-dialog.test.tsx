// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Button } from "./button.js";
import { ConfirmDialog } from "./confirm-dialog.js";

function deferred() {
  let resolve!: () => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

async function click(element: HTMLElement) {
  await act(async () => {
    fireEvent.click(element);
  });
}

describe("ConfirmDialog", () => {
  afterEach(() => cleanup());

  it("opens from its trigger as an alert dialog", async () => {
    render(
      <ConfirmDialog
        trigger={<Button variant="outline">Delete file</Button>}
        title="Delete the file?"
        description="It goes for good."
        onConfirm={() => undefined}
      />,
    );
    expect(screen.queryByRole("alertdialog")).toBeNull();
    const trigger = screen.getByRole("button", { name: "Delete file" });
    expect(trigger.className).toContain("border-border");
    await click(trigger);

    const dialog = await screen.findByRole("alertdialog", { name: "Delete the file?" });
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByText("It goes for good.").id).toBe(dialog.getAttribute("aria-describedby"));
    const confirm = screen.getByRole("button", { name: "Delete" });
    expect(confirm.className).toContain("text-destructive");
    expect(screen.getByRole("button", { name: "Cancel" })).toBeTruthy();
  });

  it("closes on Cancel without confirming", async () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog
        trigger={<Button>Remove</Button>}
        title="Remove it?"
        cancelLabel="Keep it"
        onConfirm={onConfirm}
      />,
    );
    await click(screen.getByRole("button", { name: "Remove" }));
    await click(await screen.findByRole("button", { name: "Keep it" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("keeps the confirm button disabled while onConfirm is pending, then closes", async () => {
    const pending = deferred();
    const onConfirm = vi.fn(() => pending.promise);
    render(
      <ConfirmDialog
        trigger={<Button>Remove</Button>}
        title="Remove it?"
        description="It goes for good."
        confirmLabel="Remove for good"
        variant="default"
        onConfirm={onConfirm}
      />,
    );
    await click(screen.getByRole("button", { name: "Remove" }));
    const confirm = await screen.findByRole<HTMLButtonElement>("button", {
      name: "Remove for good",
    });
    expect(confirm.className).toContain("bg-primary");
    await click(confirm);

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(confirm.disabled).toBe(true);
    expect(confirm.getAttribute("aria-busy")).toBe("true");
    await click(confirm);
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(screen.getByRole("alertdialog")).toBeTruthy();

    await act(async () => pending.resolve());
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("stays open and re-enables the confirm button when onConfirm throws", async () => {
    const pending = deferred();
    const onConfirm = vi.fn(() => pending.promise);
    render(
      <ConfirmDialog trigger={<Button>Remove</Button>} title="Remove it?" onConfirm={onConfirm} />,
    );
    await click(screen.getByRole("button", { name: "Remove" }));
    const confirm = await screen.findByRole<HTMLButtonElement>("button", { name: "Delete" });
    await click(confirm);
    expect(confirm.disabled).toBe(true);

    await act(async () => pending.reject(new Error("Offline")));
    await waitFor(() => expect(confirm.disabled).toBe(false));
    expect(screen.getByRole("alertdialog")).toBeTruthy();
    expect(confirm.hasAttribute("aria-busy")).toBe(false);

    const throwing = vi.fn(() => {
      throw new Error("Nope");
    });
    onConfirm.mockImplementation(throwing);
    await click(confirm);
    expect(throwing).toHaveBeenCalledOnce();
    expect(screen.getByRole("alertdialog")).toBeTruthy();
    expect(confirm.disabled).toBe(false);
  });

  it("can be opened and closed by its caller, without a trigger", async () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    function Caller() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Remove
          </button>
          <ConfirmDialog
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
            title="Remove it?"
            description="It goes for good."
            confirmLabel="Remove for good"
            onConfirm={onConfirm}
          />
        </>
      );
    }
    render(<Caller />);
    expect(screen.queryByRole("alertdialog")).toBeNull();
    await click(screen.getByRole("button", { name: "Remove" }));
    await click(await screen.findByRole("button", { name: "Remove for good" }));
    expect(onConfirm).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("follows a controlled open prop", async () => {
    const { rerender } = render(
      <ConfirmDialog open title="Remove it?" onConfirm={() => undefined} />,
    );
    expect(await screen.findByRole("alertdialog", { name: "Remove it?" })).toBeTruthy();
    rerender(<ConfirmDialog open={false} title="Remove it?" onConfirm={() => undefined} />);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("stays open when onConfirm returns or resolves to false, without throwing", async () => {
    const onConfirm = vi
      .fn<() => Promise<boolean | undefined> | boolean>()
      .mockReturnValueOnce(false)
      .mockResolvedValueOnce(false)
      .mockResolvedValueOnce(undefined);
    render(
      <ConfirmDialog
        trigger={<button type="button">Merge</button>}
        title="Merge it?"
        confirmLabel="Merge now"
        onConfirm={onConfirm}
      />,
    );
    await click(screen.getByRole("button", { name: "Merge" }));
    const confirm = await screen.findByRole("button", { name: "Merge now" });
    await click(confirm);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alertdialog", { name: "Merge it?" })).toBeTruthy();
    await click(confirm);
    await waitFor(() => expect((confirm as HTMLButtonElement).disabled).toBe(false));
    expect(onConfirm).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("alertdialog", { name: "Merge it?" })).toBeTruthy();
    // The third try succeeds (resolves to undefined) and closes the dialog.
    await click(confirm);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
});
