import * as React from "react";
import { Image01 } from "@konvotech/sutlac-icons";
import { FileButton } from "@konvotech/sutlac/components/file-button";
import { Row } from "./row.js";

export function FileButtonDemo() {
  const [chosen, setChosen] = React.useState<string[]>([]);
  const show = (files: File[]) => setChosen(files.map((file) => `${file.name} (${file.size} B)`));
  return (
    <div className="grid gap-3">
      <Row>
        <FileButton multiple onFiles={show} />
        <FileButton
          variant="outline"
          accept="image/*"
          icon={<Image01 data-icon="inline-start" aria-hidden="true" />}
          onFiles={show}
        >
          Choose a picture
        </FileButton>
        <FileButton variant="ghost" icon={null} disabled onFiles={show}>
          Uploads paused
        </FileButton>
      </Row>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {chosen.length > 0 ? `Chosen: ${chosen.join(", ")}` : "No files chosen yet."}
      </p>
    </div>
  );
}
