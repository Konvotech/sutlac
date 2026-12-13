import * as React from "react";
import { Inbox01, Plus01 } from "@konvotech/sutlac-icons";
import { Button } from "@konvotech/sutlac/components/button";
import {
  EmptyState,
  Page,
  PageHeader,
  PageLoading,
  QueryState,
} from "@konvotech/sutlac/components/page";
import { Skeleton } from "@konvotech/sutlac/components/skeleton";
import { Switch } from "@konvotech/sutlac/components/switch";
import { DocumentTitleProvider } from "@konvotech/sutlac/hooks/use-document-title";
import { Row } from "./row.js";

type Status = "pending" | "error" | "empty" | "data";

const statuses: ReadonlyArray<Status> = ["pending", "error", "empty", "data"];

const files = ["report.pdf", "notes.md", "budget.xlsx"];

export function PageDemo() {
  const [status, setStatus] = React.useState<Status>("data");
  const [skeleton, setSkeleton] = React.useState(true);
  const [loadingLayout, setLoadingLayout] = React.useState<"list" | "cards">("list");
  const query = {
    data: status === "data" ? files : status === "empty" ? [] : undefined,
    error: status === "error" ? new Error("The server did not answer in time.") : null,
    isPending: status === "pending",
    refetch: () => setStatus("data"),
  };
  return (
    // The page names the browser tab "Files · Playground" while this demo is on screen.
    <DocumentTitleProvider suffix="Playground">
      <div className="grid gap-4">
        <Row>
          {statuses.map((value) => (
            <Button
              key={value}
              size="sm"
              variant={status === value ? "secondary" : "ghost"}
              onClick={() => setStatus(value)}
            >
              {value}
            </Button>
          ))}
          <label className="flex items-center gap-2 text-sm">
            <Switch checked={skeleton} onCheckedChange={setSkeleton} />
            Skeleton while pending
          </label>
        </Row>
        <div className="rounded-lg border p-6">
          <Page
            title="Files"
            description="Everything uploaded to this workspace."
            actions={
              <Button size="sm">
                <Plus01 data-icon="inline-start" />
                Upload
              </Button>
            }
          >
            <QueryState
              query={query}
              {...(skeleton
                ? {
                    loading: (
                      <div className="grid gap-2" data-testid="files-skeleton">
                        {files.map((file) => (
                          <Skeleton key={file} className="h-9.5 rounded-md" />
                        ))}
                      </div>
                    ),
                    loadingLabel: "Loading files",
                  }
                : {})}
            >
              {(data) =>
                data.length === 0 ? (
                  <EmptyState
                    icon={Inbox01}
                    title="No files yet"
                    description="Upload a file to see it here."
                    action={
                      <Button size="sm" variant="outline">
                        Upload a file
                      </Button>
                    }
                  />
                ) : (
                  <ul className="grid gap-2 text-sm">
                    {data.map((file) => (
                      <li key={file} className="rounded-md border px-3 py-2">
                        {file}
                      </li>
                    ))}
                  </ul>
                )
              }
            </QueryState>
          </Page>
        </div>
        {/* An app shell that has the screen's header: the page renders only its body. */}
        <div className="overflow-hidden rounded-lg border" data-testid="page-without-header">
          <div className="flex h-14 items-center justify-between gap-2 border-b px-4">
            <h2 className="truncate text-[15px] font-semibold tracking-tight">Overview</h2>
            <Button size="sm" variant="outline">
              Last 7 days
            </Button>
          </div>
          <Page header={false} className="p-4">
            <p className="text-sm text-muted-foreground">
              <code className="font-mono">{"<Page header={false}>"}</code>: the shell's bar above is
              the screen's header, so the page adds none of its own. A string{" "}
              <code className="font-mono">title</code> would still name the tab.
            </p>
            <ul className="grid gap-2 text-sm">
              {files.map((file) => (
                <li key={file} className="rounded-md border px-3 py-2">
                  {file}
                </li>
              ))}
            </ul>
          </Page>
        </div>
        {/* PageHeader alone, in a page that keeps its own frame. */}
        <div className="flex flex-col gap-6 rounded-lg border p-6" data-testid="page-header-alone">
          <PageHeader
            title="Runs"
            description="PageHeader on its own: the same header, without Page's frame."
            actions={
              <Button size="sm" variant="outline">
                Export
              </Button>
            }
          />
          <p className="text-sm text-muted-foreground">The page's own layout goes here.</p>
        </div>
        {/* A whole page while its data loads. */}
        <div className="grid gap-3">
          <Row>
            {(["list", "cards"] as const).map((value) => (
              <Button
                key={value}
                size="sm"
                variant={loadingLayout === value ? "secondary" : "ghost"}
                onClick={() => setLoadingLayout(value)}
              >
                PageLoading layout="{value}"
              </Button>
            ))}
          </Row>
          <div className="rounded-lg border p-6">
            <PageLoading rows={loadingLayout === "cards" ? 3 : 4} layout={loadingLayout} actions />
          </div>
        </div>
        {/* Several queries as one view: it loads until both have data, and Retry reloads both. */}
        <div className="rounded-lg border p-6">
          <QueryState
            queries={[
              query,
              { data: status === "error" ? undefined : 2, error: null, isPending: false },
            ]}
            loadingLabel="Loading files and members"
          >
            {(data, members) => (
              <p className="text-sm">
                {data.length} files shared with {members} members.
              </p>
            )}
          </QueryState>
        </div>
      </div>
    </DocumentTitleProvider>
  );
}
