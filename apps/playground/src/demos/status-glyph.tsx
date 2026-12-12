import { StatusGlyph, type StatusGlyphStatus } from "@konvotech/sutlac/components/status-glyph";

const ROWS: ReadonlyArray<{ status: StatusGlyphStatus; title: string; note: string }> = [
  { status: "running", title: "Fix the login redirect", note: "Running" },
  { status: "warm", title: "Upgrade to React 19", note: "Finished, sandbox still warm" },
  { status: "unread", title: "Add dark mode to the docs", note: "Unread reply" },
  { status: "done", title: "Speed up the test suite", note: "Done" },
  { status: "failed", title: "Remove the legacy billing page", note: "Failed" },
  { status: "idle", title: "Draft the release notes", note: "Idle" },
  { status: "cancelled", title: "Migrate the CI to Buildkite", note: "Cancelled" },
];

export function StatusGlyphDemo() {
  return (
    <ul className="grid max-w-md gap-1 text-sm">
      {ROWS.map(({ status, title, note }) => (
        <li key={status} className="flex items-center gap-2.5 rounded-md border px-3 py-2">
          {/* The row says the status in text, so the glyph is decoration here. */}
          <StatusGlyph status={status} label={null} />
          <span className="min-w-0 flex-1 truncate font-medium">{title}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{note}</span>
        </li>
      ))}
    </ul>
  );
}
