import * as React from "react";
import { NativeSelect, NativeSelectOption } from "@konvotech/sutlac/components/native-select";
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
      {/* A filter bar that is the search landmark: the field inside is not one of its own. */}
      <div
        role="search"
        aria-label="Filter members"
        className="flex flex-col gap-2 sm:flex-row sm:items-center"
        data-testid="filter-bar"
      >
        <SearchField landmark={false} label="Search members" placeholder="Name or email" />
        <NativeSelect aria-label="Role" defaultValue="">
          <NativeSelectOption value="">Any role</NativeSelectOption>
          <NativeSelectOption value="admin">Admin</NativeSelectOption>
          <NativeSelectOption value="member">Member</NativeSelectOption>
        </NativeSelect>
      </div>
      <SearchField defaultValue="loading results" loading label="Search (loading)" />
      <SearchField defaultValue="disabled" disabled label="Search (disabled)" />
    </div>
  );
}
