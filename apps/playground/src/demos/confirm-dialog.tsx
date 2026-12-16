import * as React from "react";
import { Trash01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { ConfirmDialog } from "@konvotech/sutlac/components/confirm-dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@konvotech/sutlac/components/sheet";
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
        description="The dialog stays open when the action fails: onConfirm returns false."
        confirmLabel="Archive"
        variant="default"
        onConfirm={async () => {
          await wait(600);
          toast.error("Could not archive the project");
          return false;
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
      {/* Nested in a sheet: Base UI draws no backdrop for a nested dialog, so the sheet stays
          bright behind it. backdrop="always" dims the sheet too. */}
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>Nested in a sheet</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>API keys</SheetTitle>
            <SheetDescription>
              Revoking a key asks first, in a dialog over this sheet.
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-2 px-4">
            <ConfirmDialog
              trigger={<Button variant="outline">Revoke (no backdrop, default)</Button>}
              title="Revoke this key?"
              description="Apps that use it stop working."
              confirmLabel="Revoke"
              onConfirm={() => toast("Key revoked")}
            />
            <ConfirmDialog
              backdrop="always"
              trigger={<Button variant="outline">Revoke (backdrop=&quot;always&quot;)</Button>}
              title="Revoke this key?"
              description="Apps that use it stop working."
              confirmLabel="Revoke"
              onConfirm={() => toast("Key revoked")}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Row>
  );
}
