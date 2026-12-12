import * as React from "react";
import { SearchField } from "@konvotech/sutlac/components/search-field";

const RUNS = [
  "Fix the login redirect",
  "Upgrade to React 19",
  "Add dark mode to the docs",
  "Speed up the test suite",
  "Remove the legacy billing page",
];

export function SearchFieldDemo() {
  const [query, setQuery] = React.useState("");
  const [submitted, setSubmitted] = React.useState<string | null>(null);
  const matches = RUNS.filter((run) => run.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="grid max-w-sm gap-3">
      <SearchField
        value={query}
        onValueChange={setQuery}
        onSubmit={setSubmitted}
        placeholder="Search runs…"
        label="Search runs"
      />
      <ul className="grid gap-1 text-sm" aria-label="Runs">
        {matches.map((run) => (
          <li key={run} className="rounded-md border px-3 py-1.5">
            {run}
          </li>
        ))}
        {matches.length === 0 ? <li className="text-muted-foreground">No runs match.</li> : null}
      </ul>
      <p className="text-xs text-muted-foreground" data-testid="search-submitted">
        Submitted with Enter: {submitted === null ? "nothing yet" : `"${submitted}"`}
      </p>
      <SearchField defaultValue="loading results" loading label="Search (loading)" />
      <SearchField defaultValue="disabled" disabled label="Search (disabled)" />
    </div>
  );
}
