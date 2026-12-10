import * as React from "react";
import { Trash01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { ConfirmDialog } from "@konvotech/sutlac/components/confirm-dialog";
import { toast } from "@konvotech/sutlac/components/sonner";
import { Row } from "./row.js";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function ConfirmDialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Row>
      <ConfirmDialog
        trigger={
          <Button variant="outline">
            <Trash01 data-icon="inline-start" />
            Delete project
          </Button>
        }
        title="Delete this project?"
        description="The project and its history are deleted for good."
        onConfirm={async () => {
          await wait(1000);
          toast.success("Project deleted");
        }}
      />
      <ConfirmDialog
        trigger={<Button variant="outline">Archive (fails)</Button>}
        title="Archive this project?"
        description="The dialog stays open when the action fails."
        confirmLabel="Archive"
        variant="default"
        onConfirm={async () => {
          await wait(600);
          toast.error("Could not archive the project");
          throw new Error("Could not archive the project");
        }}
      />
      <Button variant="ghost" onClick={() => setOpen(true)}>
        Open without a trigger
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Sign out everywhere?"
        description="Every other session is signed out."
        confirmLabel="Sign out"
        cancelLabel="Stay signed in"
        onConfirm={() => toast("Signed out everywhere")}
      />
    </Row>
  );
}
