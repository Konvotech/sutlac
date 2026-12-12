import * as React from "react";
import { LayoutRight, Maximise01, Minimise01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import { Input } from "@konvotech/sutlac/components/input";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@konvotech/sutlac/components/resizable";
import { Row } from "./row.js";

/**
 * A side panel a button shows and hides (`open`), that can be dragged shut (`onOpenChange`),
 * and that can cover the whole group (`maximized`) while the conversation keeps its state.
 */
function SidePanelDemo() {
  const [open, setOpen] = React.useState(true);
  const [maximized, setMaximized] = React.useState(false);
  return (
    <div className="grid max-w-xl gap-2">
      <Row>
        <Button
          variant="outline"
          size="sm"
          aria-pressed={open}
          onClick={() => {
            setOpen((value) => !value);
            setMaximized(false);
          }}
        >
          <LayoutRight data-icon="inline-start" />
          {open ? "Hide the panel" : "Show the panel"}
        </Button>
        <span className="text-xs text-muted-foreground" data-testid="side-panel-state">
          open: {String(open)} · maximized: {String(maximized)}
        </span>
      </Row>
      <ResizablePanelGroup orientation="horizontal" className="h-56 rounded-lg border">
        <ResizablePanel id="conversation" minSize="40%" className="flex flex-col gap-2 p-4">
          <span className="font-semibold">Conversation</span>
          <Input placeholder="What is typed here stays" aria-label="Message" />
        </ResizablePanel>
        <ResizableHandle aria-label="Resize the side panel" />
        <ResizablePanel
          id="side-panel"
          open={open}
          onOpenChange={setOpen}
          maximized={open && maximized}
          defaultSize="40%"
          minSize="25%"
          maxSize="60%"
          className="flex flex-col bg-muted/40"
        >
          <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
            <span className="truncate text-sm font-medium">Run #42</span>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={maximized ? "Restore the panel" : "Maximise the panel"}
              onClick={() => setMaximized((value) => !value)}
            >
              {maximized ? <Minimise01 /> : <Maximise01 />}
            </Button>
          </div>
          <p className="p-3 text-sm text-muted-foreground">
            Drag the edge to resize, or all the way to the right to close.
          </p>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

export function ResizableDemo() {
  return (
    <div className="grid gap-6">
      <NestedGroups />
      <SidePanelDemo />
    </div>
  );
}

function NestedGroups() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="min-h-52 max-w-md rounded-lg border">
      <ResizablePanel defaultSize="40%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="60%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="30%">
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">Header</span>
            </div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="70%">
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">Content</span>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
