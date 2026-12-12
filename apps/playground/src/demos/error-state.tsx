import { ErrorState } from "@konvotech/sutlac/components/error-state";
import { toast } from "@konvotech/sutlac/components/sonner";

export function ErrorStateDemo() {
  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[1fr_16rem]">
      <ErrorState message="The server did not answer in time." retry={() => toast("Retrying…")} />
      {/* Inside a panel that has its own frame: compact, no border. */}
      <div className="rounded-lg bg-muted/50">
        <ErrorState
          size="sm"
          bordered={false}
          title="Couldn’t load the runs"
          message="The server did not answer in time."
          retry={() => toast("Retrying…")}
        />
      </div>
    </div>
  );
}
