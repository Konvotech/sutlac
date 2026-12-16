// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import type * as React from "react";
import { afterEach, describe, expect, it } from "vitest";

import { AlertDialog, AlertDialogContent, AlertDialogTitle } from "./alert-dialog.js";
import { ConfirmDialog } from "./confirm-dialog.js";
import { Dialog, DialogContent, DialogTitle, type DialogBackdropMode } from "./dialog.js";
import { PromptDialog } from "./prompt-dialog.js";
import { Sheet, SheetContent, SheetTitle } from "./sheet.js";

// Base UI draws no backdrop for a dialog nested in another dialog (or sheet, which is a dialog)
// unless the backdrop has `forceRender`. `backdrop="always"` asks for it.

const backdrops = (slot: string) => document.querySelectorAll(`[data-slot="${slot}"]`).length;

function Parent({ kind, children }: { kind: "dialog" | "sheet"; children: React.ReactNode }) {
  return kind === "dialog" ? (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogTitle>Settings</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  ) : (
    <Sheet defaultOpen>
      <SheetContent>
        <SheetTitle>Settings</SheetTitle>
        {children}
      </SheetContent>
    </Sheet>
  );
}

async function renderOpen(ui: React.ReactElement, nestedTitle: string) {
  render(ui);
  // The open nested dialog hides its parent from the accessibility tree, so find them by text.
  await screen.findByText("Settings");
  await screen.findByText(nestedTitle);
}

describe("nested dialog backdrop", () => {
  afterEach(cleanup);

  for (const kind of ["dialog", "sheet"] as const) {
    const parentSlot = kind === "dialog" ? "dialog-overlay" : "sheet-overlay";

    it(`draws none for a Dialog nested in a ${kind} by default, as before`, async () => {
      await renderOpen(
        <Parent kind={kind}>
          <Dialog defaultOpen>
            <DialogContent>
              <DialogTitle>Rename</DialogTitle>
            </DialogContent>
          </Dialog>
        </Parent>,
        "Rename",
      );
      const total = backdrops("dialog-overlay") + backdrops("sheet-overlay");
      expect(total).toBe(1);
      expect(backdrops(parentSlot)).toBe(1);
    });

    for (const mode of ["always"] satisfies DialogBackdropMode[]) {
      it(`draws one for a Dialog nested in a ${kind} with backdrop="${mode}"`, async () => {
        await renderOpen(
          <Parent kind={kind}>
            <Dialog defaultOpen>
              <DialogContent backdrop={mode}>
                <DialogTitle>Rename</DialogTitle>
              </DialogContent>
            </Dialog>
          </Parent>,
          "Rename",
        );
        expect(backdrops("dialog-overlay") + backdrops("sheet-overlay")).toBe(2);
        // The nested backdrop comes after the parent's popup, so it dims the parent.
        const overlays = document.querySelectorAll(
          '[data-slot="dialog-overlay"], [data-slot="sheet-overlay"]',
        );
        const parentPopup = document.querySelector(
          `[data-slot="${kind === "dialog" ? "dialog-content" : "sheet-content"}"]`,
        )!;
        expect(
          parentPopup.compareDocumentPosition(overlays[1]!) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      });
    }

    it(`draws one for an AlertDialog nested in a ${kind} with backdrop="always"`, async () => {
      await renderOpen(
        <Parent kind={kind}>
          <AlertDialog defaultOpen>
            <AlertDialogContent backdrop="always">
              <AlertDialogTitle>Discard?</AlertDialogTitle>
            </AlertDialogContent>
          </AlertDialog>
        </Parent>,
        "Discard?",
      );
      expect(backdrops("alert-dialog-overlay")).toBe(1);
    });
  }

  it("draws none for a nested AlertDialog by default", async () => {
    await renderOpen(
      <Parent kind="dialog">
        <AlertDialog defaultOpen>
          <AlertDialogContent>
            <AlertDialogTitle>Discard?</AlertDialogTitle>
          </AlertDialogContent>
        </AlertDialog>
      </Parent>,
      "Discard?",
    );
    expect(backdrops("alert-dialog-overlay")).toBe(0);
  });

  it("passes backdrop through ConfirmDialog and PromptDialog", async () => {
    await renderOpen(
      <Parent kind="sheet">
        <ConfirmDialog open title="Delete the key?" onConfirm={() => undefined} />
        <ConfirmDialog open title="Revoke the key?" backdrop="always" onConfirm={() => undefined} />
        <PromptDialog
          open
          title="Rename the key"
          label="Name"
          backdrop="always"
          onSubmit={() => undefined}
        />
      </Parent>,
      "Rename the key",
    );
    expect(screen.getByText("Delete the key?")).toBeTruthy();
    expect(screen.getByText("Revoke the key?")).toBeTruthy();
    // The sheet's own, Revoke's and Rename's; not Delete's.
    expect(backdrops("sheet-overlay")).toBe(1);
    expect(backdrops("alert-dialog-overlay")).toBe(1);
    expect(backdrops("dialog-overlay")).toBe(1);
  });

  it('draws a nested Sheet\'s backdrop with backdrop="always"', async () => {
    await renderOpen(
      <Parent kind="dialog">
        <Sheet defaultOpen>
          <SheetContent backdrop="always">
            <SheetTitle>Filters</SheetTitle>
          </SheetContent>
        </Sheet>
      </Parent>,
      "Filters",
    );
    expect(backdrops("dialog-overlay")).toBe(1);
    expect(backdrops("sheet-overlay")).toBe(1);
  });

  it("keeps the outermost dialog's backdrop either way", async () => {
    render(
      <Dialog defaultOpen>
        <DialogContent backdrop="always">
          <DialogTitle>Settings</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    await screen.findByRole("dialog", { name: "Settings" });
    expect(backdrops("dialog-overlay")).toBe(1);
  });
});
