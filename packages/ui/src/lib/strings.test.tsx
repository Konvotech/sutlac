// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "../components/button.js";
import { ConfirmDialog } from "../components/confirm-dialog.js";
import { Dialog, DialogContent, DialogFooter, DialogTitle } from "../components/dialog.js";
import { ErrorState } from "../components/error-state.js";
import { FullPageSpinner } from "../components/full-page-spinner.js";
import { QueryState } from "../components/page.js";
import { PaginationNext, PaginationPrevious } from "../components/pagination.js";
import { SearchField } from "../components/search-field.js";
import { Sheet, SheetContent, SheetTitle } from "../components/sheet.js";
import { Spinner } from "../components/spinner.js";
import { TypingIndicator } from "../components/typing-indicator.js";
import { defaultStrings, mergeStrings, StringsProvider, useStrings } from "./strings.js";

afterEach(() => cleanup());

const german = {
  loading: "Wird geladen",
  close: "Schließen",
  cancel: "Abbrechen",
  confirm: "Löschen",
  errorTitle: "Ansicht konnte nicht geladen werden",
  errorMessage: "Etwas ist schiefgelaufen.",
  retry: "Erneut versuchen",
  search: "Suchen",
  clearSearch: "Suche leeren",
  typing: "Schreibt",
  previous: "Zurück",
  next: "Weiter",
  previousPage: "Vorherige Seite",
  nextPage: "Nächste Seite",
};

describe("defaultStrings", () => {
  it("are the English strings the components used before", () => {
    expect(defaultStrings.loading).toBe("Loading");
    expect(defaultStrings.close).toBe("Close");
    expect(defaultStrings.confirm).toBe("Delete");
    expect(defaultStrings.pageRange(1, 20, 1430)).toBe("1–20 of 1,430");
    expect(defaultStrings.pageOf(2, 8)).toBe("2 / 8");
  });
});

describe("mergeStrings", () => {
  it("keeps what the overrides leave out, and merges modelPicker key by key", () => {
    const outer = mergeStrings(defaultStrings, { loading: "A", modelPicker: { title: "Modell" } });
    const inner = mergeStrings(outer, {
      close: "B",
      modelPicker: { done: "Fertig" },
      retry: undefined,
    });
    expect(inner.loading).toBe("A");
    expect(inner.close).toBe("B");
    expect(inner.retry).toBe("Retry");
    expect(inner.modelPicker).toEqual({ title: "Modell", done: "Fertig" });
    // The base is not modified.
    expect(outer.modelPicker).toEqual({ title: "Modell" });
  });

  it("merges the ModelPicker's level names level by level", () => {
    const outer = mergeStrings(defaultStrings, {
      modelPicker: { levels: { low: "Niedrig", high: "Hoch" } },
    });
    const inner = mergeStrings(outer, {
      modelPicker: { title: "Modell", levels: { high: "Stark" } },
    });
    expect(inner.modelPicker).toEqual({
      title: "Modell",
      levels: { low: "Niedrig", high: "Stark" },
    });
    expect(outer.modelPicker.levels).toEqual({ low: "Niedrig", high: "Hoch" });
    expect(mergeStrings(defaultStrings, { modelPicker: { done: "Fertig" } }).modelPicker).toEqual({
      done: "Fertig",
    });
  });
});

describe("StringsProvider", () => {
  it("gives every component its strings, and the props still win", async () => {
    render(
      <StringsProvider strings={german}>
        <Spinner />
        <FullPageSpinner className="min-h-0" />
        <TypingIndicator />
        <SearchField defaultValue="x" />
        <SearchField defaultValue="y" label="Dateien suchen" clearLabel="Leeren" />
        <ErrorState message="Kaputt." retry={() => undefined} />
        <ErrorState message="Anders." title="Eigener Titel" retryLabel="Nochmal" />
        <QueryState query={{ data: undefined, error: "nope", isPending: false }}>
          {() => null}
        </QueryState>
        <PaginationPrevious href="#1" />
        <PaginationNext href="#3" text="Mehr" />
      </StringsProvider>,
    );
    expect(screen.getAllByRole("status", { name: "Wird geladen" }).length).toBe(1);
    expect(screen.getAllByText("Wird geladen").length).toBe(1);
    expect(screen.getByText("Schreibt")).toBeTruthy();
    expect(screen.getByRole("searchbox", { name: "Suchen" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Suche leeren" })).toBeTruthy();
    expect(screen.getByRole("searchbox", { name: "Dateien suchen" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Leeren" })).toBeTruthy();
    expect(screen.getAllByText("Ansicht konnte nicht geladen werden").length).toBe(2);
    expect(screen.getByRole("button", { name: "Erneut versuchen" })).toBeTruthy();
    expect(screen.getByText("Eigener Titel")).toBeTruthy();
    expect(screen.getByText("Etwas ist schiefgelaufen.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Vorherige Seite" }).textContent).toBe("Zurück");
    expect(screen.getByRole("link", { name: "Nächste Seite" }).textContent).toBe("Mehr");
  });

  it("reaches ConfirmDialog", async () => {
    render(
      <StringsProvider strings={german}>
        <ConfirmDialog
          trigger={<Button>Entfernen</Button>}
          title="Entfernen?"
          onConfirm={() => undefined}
        />
      </StringsProvider>,
    );
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Entfernen" }));
    });
    expect(await screen.findByRole("button", { name: "Löschen" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Abbrechen" })).toBeTruthy();
  });

  it("reaches DialogContent, DialogFooter and SheetContent", () => {
    render(
      <StringsProvider strings={german}>
        <Dialog open>
          <DialogContent>
            <DialogTitle>Dialog</DialogTitle>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
        <Sheet open>
          <SheetContent closeLabel="Blatt schließen">
            <SheetTitle>Blatt</SheetTitle>
          </SheetContent>
        </Sheet>
      </StringsProvider>,
    );
    // DialogContent's icon button and DialogFooter's text button.
    // Each modal hides the page around it, so query the hidden tree too.
    expect(screen.getAllByRole("button", { name: "Schließen", hidden: true }).length).toBe(2);
    expect(screen.getByRole("button", { name: "Blatt schließen", hidden: true })).toBeTruthy();
  });

  it("merges nested providers", () => {
    function Probe() {
      const strings = useStrings();
      return (
        <p>
          {strings.loading} {strings.close} {strings.retry}
        </p>
      );
    }
    render(
      <StringsProvider strings={{ loading: "Laden", close: "Zu" }}>
        <StringsProvider strings={{ close: "Schließen" }}>
          <Probe />
        </StringsProvider>
      </StringsProvider>,
    );
    expect(screen.getByText("Laden Schließen Retry")).toBeTruthy();
  });

  it("leaves the English strings without a provider", () => {
    render(<DialogContentProbe />);
    expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
    expect(screen.getByRole("status", { name: "Loading", hidden: true })).toBeTruthy();
  });
});

function DialogContentProbe() {
  return (
    <>
      <Spinner />
      <Dialog open>
        <DialogContent>
          <DialogTitle>Dialog</DialogTitle>
        </DialogContent>
      </Dialog>
    </>
  );
}
