import { File02, Search01, Terminal } from "@konvotech/sutlac-icons";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@konvotech/sutlac/components/trace";

function Steps({ size }: { size?: "sm" }) {
  return (
    <Trace className="max-w-md" {...(size ? { size } : {})}>
      <TraceLine>
        <TraceIcon>
          <Search01 />
        </TraceIcon>
        <TraceTitle>Searched the codebase</TraceTitle>
        <TraceDescription>12 results</TraceDescription>
      </TraceLine>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <File02 />
            </TraceIcon>
            <TraceTitle>Read 3 files</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="font-mono text-xs">
          src/components/button.tsx
          <br />
          src/components/dialog.tsx
          <br />
          src/lib/utils.ts
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine status="error">
        <TraceIcon>
          <Terminal />
        </TraceIcon>
        <TraceTitle>npm test failed</TraceTitle>
        <TraceDescription>exit 1</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Terminal />
        </TraceIcon>
        <TraceTitle>Running the build</TraceTitle>
      </TraceLine>
    </Trace>
  );
}

export function TraceDemo() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Steps />
      <div className="grid content-start gap-2">
        <p className="text-sm">
          The agent's prose is at the usual size; with <code className="font-mono">size="sm"</code>{" "}
          its steps are a size under it.
        </p>
        <Steps size="sm" />
      </div>
    </div>
  );
}
