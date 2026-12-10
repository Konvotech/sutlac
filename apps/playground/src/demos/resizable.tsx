import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@konvotech/sutlac/components/resizable";

export function ResizableDemo() {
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
