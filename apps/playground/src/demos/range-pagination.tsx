import * as React from "react";
import { RangePagination } from "@konvotech/sutlac/components/range-pagination";

const runs = Array.from({ length: 143 }, (_, index) => `Run #${143 - index}`);
const pageSize = 5;

export function RangePaginationDemo() {
  const [page, setPage] = React.useState(1);
  const rows = runs.slice((page - 1) * pageSize, page * pageSize);
  return (
    <div className="grid max-w-xl gap-4">
      <ul className="grid gap-2 text-sm">
        {rows.map((run) => (
          <li key={run} className="rounded-md border px-3 py-2">
            {run}
          </li>
        ))}
      </ul>
      <RangePagination page={page} pageSize={pageSize} total={runs.length} onPageChange={setPage} />
      <RangePagination page={1} pageSize={20} total={0} onPageChange={() => {}} bordered={false} />
    </div>
  );
}
