import type { ReactNode } from "react";
import type { IconComponent } from "@konvotech/sutlac-icons";

import { useDocumentTitle } from "../hooks/use-document-title.js";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty.js";
import { ErrorState } from "./error-state.js";
import { Spinner } from "./spinner.js";

/**
 * Standard page frame: a header of title, description, and actions, ruled off from the content.
 * The window around it (an app shell, a console) supplies the margins.
 *
 * A string `title` also names the browser tab while the page is mounted (see
 * `useDocumentTitle`; wrap the app in `DocumentTitleProvider` to append the product name).
 */
function Page({
  title,
  description,
  actions,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  useDocumentTitle(typeof title === "string" ? title : null);
  return (
    <div data-slot="page" className="flex w-full min-w-0 flex-col gap-6">
      <header
        data-slot="page-header"
        className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between"
      >
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          {description ? (
            <p className="max-w-3xl text-sm text-pretty text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {actions ? (
          <div data-slot="page-actions" className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        ) : null}
      </header>
      {children}
    </div>
  );
}

/**
 * A dashed box with an icon, a title, an optional description and an optional action, for lists
 * with nothing in them yet. Built on `Empty`; the class overrides keep its compact look.
 */
function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: IconComponent;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Empty
      data-slot="empty-state"
      className="w-auto flex-initial gap-3 rounded-xl border text-wrap"
    >
      <EmptyHeader className="max-w-none gap-1">
        <EmptyMedia>
          <Icon className="size-8 text-muted-foreground" aria-hidden />
        </EmptyMedia>
        <EmptyTitle className="text-base tracking-normal">{title}</EmptyTitle>
        {description ? (
          <EmptyDescription className="text-sm">{description}</EmptyDescription>
        ) : null}
      </EmptyHeader>
      {action}
    </Empty>
  );
}

type QueryLike<T> = {
  data: T | undefined;
  error: unknown;
  isPending: boolean;
  refetch?: () => unknown;
};

/**
 * Renders the loading and error states of a query (TanStack Query's result fits), and the content
 * once data is there. A failed query shows `ErrorState`, with a Retry button when it has
 * `refetch`.
 */
function QueryState<T>({
  query,
  children,
  loadingLabel = "Loading",
  errorTitle = "Couldn’t load this view",
  fallbackErrorMessage = "Something went wrong.",
  retryLabel = "Retry",
}: {
  query: QueryLike<T>;
  children: (data: T) => ReactNode;
  /** Screen reader text while the query is pending. */
  loadingLabel?: string;
  errorTitle?: ReactNode;
  /** Shown when the error is not an `Error` with a message. */
  fallbackErrorMessage?: ReactNode;
  retryLabel?: ReactNode;
}) {
  if (query.error) {
    const { refetch } = query;
    return (
      <ErrorState
        title={errorTitle}
        message={
          query.error instanceof Error && query.error.message
            ? query.error.message
            : fallbackErrorMessage
        }
        retryLabel={retryLabel}
        {...(refetch ? { retry: () => void refetch() } : {})}
      />
    );
  }
  if (query.isPending || query.data === undefined) {
    return (
      <div
        data-slot="query-state-loading"
        className="flex justify-center p-12 text-muted-foreground"
        role="status"
      >
        <Spinner className="size-5" role={undefined} aria-label={undefined} aria-hidden />
        <span className="sr-only">{loadingLabel}</span>
      </div>
    );
  }
  return <>{children(query.data)}</>;
}

export { EmptyState, Page, QueryState, type QueryLike };
