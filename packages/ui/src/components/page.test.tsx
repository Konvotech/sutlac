// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Inbox01 } from "@konvotech/sutlac-icons";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DocumentTitleProvider } from "../hooks/use-document-title.js";
import { EmptyState, Page, QueryState } from "./page.js";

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
});
