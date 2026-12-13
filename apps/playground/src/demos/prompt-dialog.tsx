import * as React from "react";
import { FolderPlus01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { PromptDialog } from "@konvotech/sutlac/components/prompt-dialog";
import { toast } from "@konvotech/sutlac/components/sonner";
import { Row } from "./row.js";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function PromptDialogDemo() {
  const [name, setName] = React.useState("Quarterly reports");
  const [renaming, setRenaming] = React.useState(false);
  return (
    <Row>
      <PromptDialog
        trigger={
          <Button variant="outline">
            <FolderPlus01 data-icon="inline-start" />
            New folder
          </Button>
        }
        title="New folder"
        label="Name"
        placeholder="Untitled folder"
        submitLabel="Create"
        onSubmit={async (value) => {
          await wait(800);
          toast.success(`Created “${value}”`);
        }}
      />
      {/* Controlled, from a menu item for example. "taken" fails, so the dialog stays open. */}
      <Button variant="outline" onClick={() => setRenaming(true)}>
        Rename “{name}”
      </Button>
      <PromptDialog
        open={renaming}
        onOpenChange={setRenaming}
        title="Rename the folder"
        description="Try “taken” to see a failure keep the dialog open."
        label="Name"
        initialValue={name}
        inputProps={{ maxLength: 80 }}
        onSubmit={async (value) => {
          await wait(600);
          if (value.toLowerCase() === "taken") {
            toast.error("That name is taken");
            return false;
          }
          setName(value);
        }}
      />
    </Row>
  );
}
