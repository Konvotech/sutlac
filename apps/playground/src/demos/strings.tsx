import * as React from "react";
import { Button } from "@konvotech/sutlac/components/button";
import { ConfirmDialog } from "@konvotech/sutlac/components/confirm-dialog";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@konvotech/sutlac/components/dialog";
import { ErrorState } from "@konvotech/sutlac/components/error-state";
import { SearchField } from "@konvotech/sutlac/components/search-field";
import { Spinner } from "@konvotech/sutlac/components/spinner";
import { StringsProvider, type Strings } from "@konvotech/sutlac/lib/strings";
import { Row } from "./row.js";

// A module constant, so the provider's value stays the same object between renders.
const german: Partial<Strings> = {
  loading: "Wird geladen",
  close: "Schließen",
  cancel: "Abbrechen",
  confirm: "Löschen",
  errorTitle: "Ansicht konnte nicht geladen werden",
  retry: "Erneut versuchen",
  search: "Suchen",
  clearSearch: "Suche leeren",
  pageRange: (from, to, total) => `${from}–${to} von ${total}`,
};

export function StringsDemo() {
  const [localised, setLocalised] = React.useState(true);
  const content = (
    <div className="grid gap-4">
      <Row>
        <ConfirmDialog
          trigger={<Button variant="outline">{localised ? "Datei löschen" : "Delete file"}</Button>}
          title={localised ? "Datei löschen?" : "Delete the file?"}
          onConfirm={() => undefined}
        />
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            {localised ? "Dialog öffnen" : "Open dialog"}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{localised ? "Einstellungen" : "Settings"}</DialogTitle>
            </DialogHeader>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
        <Spinner />
        <SearchField className="max-w-xs" defaultValue="report" />
      </Row>
      <ErrorState
        size="sm"
        message={localised ? "Der Server antwortet nicht." : "The server did not answer."}
        retry={() => undefined}
      />
    </div>
  );
  return (
    <div className="grid gap-4">
      <Row>
        <Button
          size="sm"
          variant={localised ? "secondary" : "ghost"}
          onClick={() => setLocalised(true)}
        >
          Deutsch (StringsProvider)
        </Button>
        <Button
          size="sm"
          variant={localised ? "ghost" : "secondary"}
          onClick={() => setLocalised(false)}
        >
          English (defaults)
        </Button>
      </Row>
      {localised ? <StringsProvider strings={german}>{content}</StringsProvider> : content}
    </div>
  );
}
