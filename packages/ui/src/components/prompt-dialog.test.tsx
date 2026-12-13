// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState, type FormEvent } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { StringsProvider } from "../lib/strings.js";
import { Button } from "./button.js";
import { PromptDialog } from "./prompt-dialog.js";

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

function type(input: HTMLElement, value: string) {
  fireEvent.change(input, { target: { value } });
}

describe("PromptDialog", () => {
  afterEach(() => cleanup());

  it("opens from its trigger with a labelled field holding initialValue", async () => {
    render(
      <PromptDialog
        trigger={<Button variant="outline">Rename</Button>}
        title="Rename the folder"
        description="Everyone with access sees the new name."
        label="Name"
        initialValue="Reports"
        onSubmit={() => undefined}
      />,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
    await click(screen.getByRole("button", { name: "Rename" }));
    const dialog = await screen.findByRole("dialog", { name: "Rename the folder" });
    expect(dialog.getAttribute("data-slot")).toBe("prompt-dialog");
    expect(screen.getByText("Everyone with access sees the new name.")).toBeTruthy();
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Name" });
    expect(input.value).toBe("Reports");
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeTruthy();
  });

  it("submits the trimmed text and closes", async () => {
    const onSubmit = vi.fn();
    render(
      <PromptDialog
        trigger={<Button>New folder</Button>}
        title="New folder"
        label="Name"
        submitLabel="Create"
        onSubmit={onSubmit}
      />,
    );
    await click(screen.getByRole("button", { name: "New folder" }));
    const submit = await screen.findByRole<HTMLButtonElement>("button", { name: "Create" });
    // Required: nothing to submit yet.
    expect(submit.disabled).toBe(true);
    type(screen.getByRole("textbox", { name: "Name" }), "   ");
    expect(submit.disabled).toBe(true);
    type(screen.getByRole("textbox", { name: "Name" }), "  Invoices ");
    expect(submit.disabled).toBe(false);
    await click(submit);
    expect(onSubmit).toHaveBeenCalledWith("Invoices");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("submits on Enter, untrimmed with trim={false}, empty when not required", async () => {
    const onSubmit = vi.fn();
    render(
      <PromptDialog
        defaultOpen
        title="Note"
        label="Note"
        hideLabel
        required={false}
        trim={false}
        onSubmit={onSubmit}
      />,
    );
    const input = await screen.findByRole("textbox", { name: "Note" });
    expect(screen.getByText("Note", { selector: "label" }).className).toContain("sr-only");
    type(input, " a ");
    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });
    expect(onSubmit).toHaveBeenLastCalledWith(" a ");
  });

  it("waits for onSubmit, and stays open when it fails or returns false", async () => {
    const pending = deferred();
    const onSubmit = vi.fn<(value: string) => unknown>(() => pending.promise);
    render(
      <PromptDialog
        trigger={<Button>Rename</Button>}
        title="Rename"
        label="Name"
        initialValue="Old"
        onSubmit={onSubmit}
      />,
    );
    await click(screen.getByRole("button", { name: "Rename" }));
    const submit = await screen.findByRole<HTMLButtonElement>("button", { name: "Save" });
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Name" });
    await click(submit);
    expect(submit.disabled).toBe(true);
    expect(submit.getAttribute("aria-busy")).toBe("true");
    expect(input.readOnly).toBe(true);

    await act(async () => pending.reject(new Error("Taken")));
    await waitFor(() => expect(submit.disabled).toBe(false));
    expect(input.readOnly).toBe(false);
    expect(screen.getByRole("dialog")).toBeTruthy();

    onSubmit.mockReturnValueOnce(false);
    await click(submit);
    expect(screen.getByRole("dialog")).toBeTruthy();

    onSubmit.mockResolvedValueOnce(undefined);
    await click(submit);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(onSubmit).toHaveBeenCalledTimes(3);
  });

  it("is controlled with open, and starts from initialValue each time it opens", async () => {
    const onOpenChange = vi.fn();
    function Caller() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Rename
          </button>
          <PromptDialog
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
            title="Rename"
            label="Name"
            initialValue="Draft"
            onSubmit={() => undefined}
          />
        </>
      );
    }
    render(<Caller />);
    await click(screen.getByRole("button", { name: "Rename" }));
    type(await screen.findByRole("textbox", { name: "Name" }), "Changed");
    await click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(onOpenChange).toHaveBeenCalledWith(false);

    await click(screen.getByRole("button", { name: "Rename" }));
    const input = await screen.findByRole<HTMLInputElement>("textbox", { name: "Name" });
    expect(input.value).toBe("Draft");
  });

  it("does not submit while an IME composition is in progress", async () => {
    const onSubmit = vi.fn();
    render(<PromptDialog defaultOpen title="Rename" label="Name" onSubmit={onSubmit} />);
    const input = await screen.findByRole("textbox", { name: "Name" });
    type(input, "にほん");
    fireEvent.compositionStart(input);
    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.compositionEnd(input);
    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });
    expect(onSubmit).toHaveBeenCalledWith("にほん");
  });

  it("does not submit a form around it", async () => {
    const outer = vi.fn((event: FormEvent) => event.preventDefault());
    const onSubmit = vi.fn();
    render(
      <form onSubmit={outer}>
        <PromptDialog
          defaultOpen
          title="Rename"
          label="Name"
          initialValue="A"
          onSubmit={onSubmit}
        />
      </form>,
    );
    await click(await screen.findByRole("button", { name: "Save" }));
    expect(onSubmit).toHaveBeenCalledWith("A");
    expect(outer).not.toHaveBeenCalled();
  });

  it("takes its button labels from StringsProvider", async () => {
    render(
      <StringsProvider strings={{ save: "Speichern", cancel: "Abbrechen" }}>
        <PromptDialog defaultOpen title="Umbenennen" label="Name" onSubmit={() => undefined} />
      </StringsProvider>,
    );
    expect(await screen.findByRole("button", { name: "Speichern" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Abbrechen" })).toBeTruthy();
  });
});
