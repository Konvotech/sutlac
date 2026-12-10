import { ErrorState } from "@konvotech/sutlac/components/error-state";
import { toast } from "@konvotech/sutlac/components/sonner";

export function ErrorStateDemo() {
  return (
    <ErrorState message="The server did not answer in time." retry={() => toast("Retrying…")} />
  );
}
