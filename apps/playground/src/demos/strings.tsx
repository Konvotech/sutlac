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
import { ModelPicker, type ReasoningLevel } from "@konvotech/sutlac/components/model-picker";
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
  modelPicker: {
    title: "Modell",
    search: "Erlaubte Modelle suchen…",
    default: "Standard",
    // The reasoning levels' names (0.7.0); a `labels.levels` prop still wins per level.
    levels: { low: "Niedrig", medium: "Mittel", high: "Hoch", xhigh: "Sehr hoch" },
  },
};

const pickerModels = [
  {
    id: "smart-2",
    displayName: "Smart",
    reasoning: {
      mode: "selectable" as const,
      levels: ["low", "medium", "high", "xhigh"] satisfies ReasoningLevel[],
      defaultLevel: "medium" as const,
    },
  },
  { id: "fast-1", displayName: "Fast", reasoning: { mode: "none" as const } },
];

export function StringsDemo() {
  const [localised, setLocalised] = React.useState(true);
  const [selection, setSelection] = React.useState<{ modelId: string; level?: ReasoningLevel }>({
    modelId: "smart-2",
    level: "high",
  });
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
        <ModelPicker
          models={pickerModels}
          value={selection.modelId}
          {...(selection.level ? { reasoningLevel: selection.level } : {})}
          layout="popover"
          onSelectionChange={async ({ modelId, reasoningLevel }) =>
            setSelection({ modelId, ...(reasoningLevel ? { level: reasoningLevel } : {}) })
          }
        />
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
