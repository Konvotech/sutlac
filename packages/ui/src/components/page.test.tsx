// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Inbox01 } from "@konvotech/sutlac-icons";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DocumentTitleProvider } from "../hooks/use-document-title.js";
import { StringsProvider } from "../lib/strings.js";
import {
  EmptyState,
  mergeQueries,
  Page,
  PageHeader,
  PageLoading,
  PageSkeleton,
  QueryState,
} from "./page.js";

afterEach(() => cleanup());

describe("Page", () => {
  it("renders the title, description and actions above the content", () => {
    render(
      <Page title="Files" description="Everything you uploaded." actions={<button>Upload</button>}>
        <p>content</p>
      </Page>,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Files" })).toBeTruthy();
    expect(screen.getByText("Everything you uploaded.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Upload" })).toBeTruthy();
    expect(screen.getByText("content")).toBeTruthy();
  });

  it("names the tab after the page while it is open, without a suffix by default", () => {
    document.title = "Before";
    const { unmount } = render(<Page title="Files">content</Page>);
    expect(document.title).toBe("Files");
    unmount();
    expect(document.title).toBe("Before");
  });

  it("appends the suffix from DocumentTitleProvider and restores the title on unmount", () => {
    document.title = "Acme by Konvotech";
    const { unmount } = render(
      <DocumentTitleProvider suffix="Acme">
        <Page title="Files">content</Page>
      </DocumentTitleProvider>,
    );
    expect(document.title).toBe("Files · Acme");
    unmount();
    expect(document.title).toBe("Acme by Konvotech");
  });

  it("uses a custom separator", () => {
    document.title = "Before";
    render(
      <DocumentTitleProvider suffix="Acme" separator=" | ">
        <Page title="Files">content</Page>
      </DocumentTitleProvider>,
    );
    expect(document.title).toBe("Files | Acme");
  });

  it("renders only the body with header={false}, and still names the tab", () => {
    document.title = "Before";
    const { container } = render(
      <Page header={false} title="Overview" className="px-4">
        <p>content</p>
      </Page>,
    );
    expect(screen.queryByRole("heading")).toBeNull();
    expect(container.querySelector('[data-slot="page-header"]')).toBeNull();
    expect(screen.getByText("content")).toBeTruthy();
    const page = container.querySelector<HTMLElement>('[data-slot="page"]')!;
    expect(page.dataset.header).toBe("none");
    expect(page.className).toContain("px-4");
    expect(page.firstElementChild?.textContent).toBe("content");
    expect(document.title).toBe("Overview");
  });

  it("needs no title with header={false}", () => {
    document.title = "Before";
    render(
      <Page header={false}>
        <p>content</p>
      </Page>,
    );
    expect(screen.getByText("content")).toBeTruthy();
    expect(document.title).toBe("Before");
  });

  it("renders an app's own header in place of the page's", () => {
    const { container } = render(
      <Page header={<header data-testid="shell-header">Overview</header>} title="Overview">
        <p>content</p>
      </Page>,
    );
    expect(container.querySelector('[data-slot="page-header"]')).toBeNull();
    const page = container.querySelector<HTMLElement>('[data-slot="page"]')!;
    expect(page.dataset.header).toBe("custom");
    expect(page.firstElementChild).toBe(screen.getByTestId("shell-header"));
    expect(screen.getByText("content")).toBeTruthy();
  });

  it("types the header's parts as needing the header", () => {
    // @ts-expect-error description and actions belong to the page's own header
    void (<Page header={false} description="Gone" children="x" />);
    // @ts-expect-error the page's own header needs a title
    void (<Page children="x" />);
    // @ts-expect-error without its header, the title only names the tab, so it is a string
    void (<Page header={false} title={<b>Files</b>} children="x" />);
  });

  it("keeps its own header by default", () => {
    const { container } = render(<Page title="Files">content</Page>);
    const page = container.querySelector<HTMLElement>('[data-slot="page"]')!;
    expect(page.dataset.header).toBe("page");
    expect(container.querySelector('[data-slot="page-header"]')).not.toBeNull();
  });

  it("leaves the tab alone when the title is not a string", () => {
    document.title = "Before";
    render(<Page title={<span>Files</span>}>content</Page>);
    expect(document.title).toBe("Before");
  });
});

describe("EmptyState", () => {
  it("renders an icon, title, description and action on Empty", () => {
    const { container } = render(
      <EmptyState
        icon={Inbox01}
        title="No files yet"
        description="Upload one to get started."
        action={<button>Upload</button>}
      />,
    );
    const root = container.querySelector('[data-slot="empty-state"]');
    expect(root?.className).toContain("border-dashed");
    expect(root?.className).not.toContain("flex-1");
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("No files yet").getAttribute("data-slot")).toBe("empty-title");
    expect(screen.getByText("Upload one to get started.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Upload" })).toBeTruthy();
  });
});

describe("QueryState", () => {
  it("offers a retry when the query failed", () => {
    const refetch = vi.fn();
    render(
      <QueryState
        query={{
          data: undefined,
          error: new Error("The server is down."),
          isPending: false,
          refetch,
        }}
      >
        {() => <p>Loaded</p>}
      </QueryState>,
    );
    expect(screen.getByText("Couldn’t load this view")).toBeTruthy();
    expect(screen.getByText("The server is down.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(refetch).toHaveBeenCalledOnce();
    expect(screen.queryByText("Loaded")).toBeNull();
  });

  it("falls back to a generic message, without a retry when there is no refetch", () => {
    render(
      <QueryState query={{ data: undefined, error: "nope", isPending: false }}>
        {() => <p>Loaded</p>}
      </QueryState>,
    );
    expect(screen.getByText("Something went wrong.")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("takes its strings as props", () => {
    render(
      <QueryState
        query={{ data: undefined, error: {}, isPending: false, refetch: () => undefined }}
        errorTitle="Laden fehlgeschlagen"
        fallbackErrorMessage="Etwas ist schiefgelaufen."
        retryLabel="Erneut versuchen"
      >
        {() => <p>Loaded</p>}
      </QueryState>,
    );
    expect(screen.getByText("Laden fehlgeschlagen")).toBeTruthy();
    expect(screen.getByText("Etwas ist schiefgelaufen.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Erneut versuchen" })).toBeTruthy();
  });

  it("shows a status while pending", () => {
    const { rerender } = render(
      <QueryState query={{ data: undefined, error: null, isPending: true }}>
        {() => <p>Loaded</p>}
      </QueryState>,
    );
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("Loading");
    expect(status.querySelector("svg")?.getAttribute("role")).toBeNull();
    expect(screen.queryByText("Loaded")).toBeNull();

    rerender(
      <QueryState query={{ data: undefined, error: null, isPending: true }} loadingLabel="Laden">
        {() => <p>Loaded</p>}
      </QueryState>,
    );
    expect(screen.getByRole("status").textContent).toBe("Laden");
  });

  it("renders the children with the data", () => {
    render(
      <QueryState query={{ data: { name: "Ada" }, error: null, isPending: false }}>
        {(data) => <p>Hello {data.name}</p>}
      </QueryState>,
    );
    expect(screen.getByText("Hello Ada")).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows a custom skeleton while pending, and still announces the status", () => {
    render(
      <QueryState
        query={{ data: undefined, error: null, isPending: true }}
        loading={<div data-testid="skeleton">rows</div>}
        loadingLabel="Loading runs"
      >
        {() => <p>Loaded</p>}
      </QueryState>,
    );
    expect(screen.getByTestId("skeleton")).toBeTruthy();
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("Loading runs");
    expect(status.querySelector("svg")).toBeNull();
    expect(screen.queryByText("Loaded")).toBeNull();
  });

  it("waits for several queries and hands their data to the children in order", () => {
    const chats = { data: undefined as string[] | undefined, error: null, isPending: true };
    const runs = { data: [1, 2, 3], error: null, isPending: false };
    const view = (
      <QueryState queries={[chats, runs]}>
        {(chatList, runList) => (
          <p>
            {chatList.join(", ")} · {runList.length} runs
          </p>
        )}
      </QueryState>
    );
    const { rerender } = render(view);
    expect(screen.getByRole("status")).toBeTruthy();

    chats.data = ["Deploys", "Billing"];
    chats.isPending = false;
    rerender(
      <QueryState queries={[chats, runs]}>
        {(chatList, runList) => (
          <p>
            {chatList.join(", ")} · {runList.length} runs
          </p>
        )}
      </QueryState>,
    );
    expect(screen.getByText("Deploys, Billing · 3 runs")).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("fails with the first error of several queries and retries all of them", () => {
    const refetchChats = vi.fn();
    const refetchRuns = vi.fn();
    render(
      <QueryState
        queries={[
          { data: ["Deploys"], error: null, isPending: false, refetch: refetchChats },
          {
            data: undefined,
            error: new Error("Runs are down"),
            isPending: false,
            refetch: refetchRuns,
          },
        ]}
      >
        {() => <p>Loaded</p>}
      </QueryState>,
    );
    expect(screen.getByText("Runs are down")).toBeTruthy();
    expect(screen.queryByText("Loaded")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(refetchChats).toHaveBeenCalledTimes(1);
    expect(refetchRuns).toHaveBeenCalledTimes(1);
  });
});

describe("mergeQueries", () => {
  const loaded = <T,>(data: T) => ({ data, error: null, isPending: false });

  it("has data once every query has some, as a tuple or merged", () => {
    const tuple = mergeQueries([loaded("a"), loaded(2)]);
    expect(tuple).toMatchObject({ data: ["a", 2], isPending: false, error: undefined });
    const merged = mergeQueries([loaded("a"), loaded(2)], (name, count) => ({ name, count }));
    expect(merged.data).toEqual({ name: "a", count: 2 });
  });

  it("is pending while a query without data loads, and ignores the errors until then", () => {
    const pending = { data: undefined, error: null, isPending: true };
    const failed = { data: undefined, error: new Error("down"), isPending: false };
    expect(mergeQueries([pending, failed])).toMatchObject({
      data: undefined,
      isPending: true,
      error: undefined,
    });
    expect(mergeQueries([loaded(1), failed]).error).toBe(failed.error);
  });

  it("keeps the data on screen when a refetch of a loaded query fails", () => {
    const stale = { data: [1], error: new Error("poll failed"), isPending: false };
    expect(mergeQueries([stale, loaded("a")])).toMatchObject({
      data: [[1], "a"],
      error: undefined,
    });
  });
});

describe("PageHeader", () => {
  it("is Page's header on its own: an h1, the description and the actions", () => {
    document.title = "Before";
    const { container } = render(
      <PageHeader
        title="Runs"
        description="Every run in this workspace."
        actions={<button>New run</button>}
        className="mb-6"
      />,
    );
    const header = container.querySelector<HTMLElement>('[data-slot="page-header"]')!;
    expect(header.tagName).toBe("HEADER");
    expect(header.className).toContain("border-b");
    expect(header.className).toContain("mb-6");
    expect(screen.getByRole("heading", { level: 1, name: "Runs" })).toBeTruthy();
    expect(screen.getByText("Every run in this workspace.")).toBeTruthy();
    expect(
      container.querySelector('[data-slot="page-actions"]')?.contains(screen.getByRole("button")),
    ).toBe(true);
    // No page frame, and the tab keeps its name.
    expect(container.querySelector('[data-slot="page"]')).toBeNull();
    expect(document.title).toBe("Before");
  });

  it("leaves out the description and the actions when there are none", () => {
    const { container } = render(<PageHeader title="Runs" />);
    expect(container.querySelector("p")).toBeNull();
    expect(container.querySelector('[data-slot="page-actions"]')).toBeNull();
  });

  it("renders the same markup as Page's own header", () => {
    const own = render(
      <Page title="Runs" description="All of them." actions={<button>New</button>}>
        body
      </Page>,
    );
    const pageHeader = own.container.querySelector('[data-slot="page-header"]')!.outerHTML;
    own.unmount();
    const alone = render(
      <PageHeader title="Runs" description="All of them." actions={<button>New</button>} />,
    );
    expect(alone.container.innerHTML).toBe(pageHeader);
  });
});

describe("PageSkeleton and PageLoading", () => {
  it("draws the header and a row per row", () => {
    const { container } = render(<PageSkeleton rows={3} />);
    const skeleton = container.querySelector<HTMLElement>('[data-slot="page-skeleton"]')!;
    expect(skeleton.dataset.layout).toBe("list");
    expect(skeleton.getAttribute("role")).toBeNull();
    expect(container.querySelector('[data-slot="page-skeleton-header"]')).not.toBeNull();
    const body = container.querySelector('[data-slot="page-skeleton-body"]')!;
    expect(body.className).toContain("border-t");
    expect(body.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(3);
  });

  it("draws cards, an actions placeholder, or the body alone", () => {
    const { container } = render(<PageSkeleton layout="cards" rows={4} actions />);
    const body = container.querySelector('[data-slot="page-skeleton-body"]')!;
    expect(body.className).toContain("grid");
    expect(body.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(4);
    // Title, description and the actions.
    expect(
      container.querySelectorAll('[data-slot="page-skeleton-header"] [data-slot="skeleton"]'),
    ).toHaveLength(3);
    cleanup();

    const bodyOnly = render(<PageSkeleton header={false} rows={2} />);
    expect(bodyOnly.container.querySelector('[data-slot="page-skeleton-header"]')).toBeNull();
    expect(
      bodyOnly.container.querySelector('[data-slot="page-skeleton-body"]')!.className,
    ).not.toContain("border-t");
  });

  it("is a status named Loading by default, five rows like the apps' PageLoading", () => {
    const { container } = render(<PageLoading />);
    const status = screen.getByRole("status", { name: "Loading" });
    expect(status.dataset.slot).toBe("page-loading");
    expect(
      container.querySelectorAll('[data-slot="page-skeleton-body"] [data-slot="skeleton"]'),
    ).toHaveLength(5);
  });

  it("takes its name from label, else from StringsProvider", () => {
    render(
      <StringsProvider strings={{ loading: "Wird geladen" }}>
        <PageLoading rows={2} />
        <PageLoading rows={2} label="Loading runs" />
      </StringsProvider>,
    );
    expect(screen.getByRole("status", { name: "Wird geladen" })).toBeTruthy();
    expect(screen.getByRole("status", { name: "Loading runs" })).toBeTruthy();
  });
});
