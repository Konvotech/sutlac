"use client";

import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IconComponent } from "@konvotech/sutlac-icons";

import { useDocumentTitle } from "../hooks/use-document-title.js";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty.js";
import { ErrorState } from "./error-state.js";
import { Skeleton } from "./skeleton.js";
import { Spinner } from "./spinner.js";

type PageHeaderProps = Omit<ComponentProps<"header">, "title" | "children"> & {
  /** The page's name, in an `h1`. */
  title: ReactNode;
  /** A line under the title, muted. */
  description?: ReactNode;
  /** Buttons at the end of the header (below the title on phones). */
  actions?: ReactNode;
};

/**
 * A page's header on its own: an `h1` with the title, the description under it and the actions
 * at the end, ruled off from what follows. It is the header `Page` renders, for pages that keep
 * their own frame; unlike `Page`, it does not name the browser tab (call `useDocumentTitle`).
 */
function PageHeader({ title, description, actions, className, ...props }: PageHeaderProps) {
  return (
    <header
      data-slot="page-header"
      className={cn(
        "flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between",
        className,
      )}
      {...props}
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
  );
}

type PageBaseProps = {
  children: ReactNode;
  /** Classes for the page's frame (a flex column with a 1.5rem gap between its parts). */
  className?: string;
};

type PageWithHeaderProps = PageBaseProps & {
  /** The page's own header (the default): an `h1` with the title, the description and the actions. */
  header?: true;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};

type PageWithoutHeaderProps = PageBaseProps & {
  /**
   * `false`: no header, only the body, for an app whose shell already has the screen's header
   * (and its `h1`). An element: that header instead of the page's own, at the top of the frame.
   */
  header: false | ReactElement;
  /** Names the browser tab while the page is mounted; nothing is rendered for it. */
  title?: string;
  description?: never;
  actions?: never;
};

type PageProps = PageWithHeaderProps | PageWithoutHeaderProps;

/**
 * Standard page frame: a header of title, description, and actions, ruled off from the content.
 * The window around it (an app shell, a console) supplies the margins. `header={false}` renders
 * only the body, for apps whose shell has the header; `header={<AppHeader />}` puts the app's own
 * header in its place.
 *
 * A string `title` also names the browser tab while the page is mounted (see
 * `useDocumentTitle`; wrap the app in `DocumentTitleProvider` to append the product name).
 */
function Page({ title, description, actions, children, header = true, className }: PageProps) {
  useDocumentTitle(typeof title === "string" ? title : null);
  return (
    <div
      data-slot="page"
      data-header={header === true ? "page" : header === false ? "none" : "custom"}
      className={cn("flex w-full min-w-0 flex-col gap-6", className)}
    >
      {header === true ? (
        <PageHeader title={title} description={description} actions={actions} />
      ) : header === false ? null : (
        header
      )}
      {children}
    </div>
  );
}

type PageSkeletonProps = Omit<ComponentProps<"div">, "children"> & {
  /** How many rows (`list`) or cards (`cards`). Default 5. */
  rows?: number;
  /**
   * `list` (default): full-width rows under a rule, for a table or a list. `cards`: a grid of
   * cards, one column on phones and up to three on wide screens.
   */
  layout?: "list" | "cards";
  /** The header's placeholder (a title and a description). `false` for the body only. */
  header?: boolean;
  /** Also a placeholder for the header's actions. */
  actions?: boolean;
};

/**
 * The shape of a page while its data loads: the header's title and description, then rows or
 * cards. Only the look; `PageLoading` is the same with a "Loading" status for screen readers.
 */
function PageSkeleton({
  rows = 5,
  layout = "list",
  header = true,
  actions = false,
  className,
  ...props
}: PageSkeletonProps) {
  const items = Array.from({ length: Math.max(0, rows) }, (_, index) => index);
  return (
    <div
      data-slot="page-skeleton"
      data-layout={layout}
      className={cn("flex w-full min-w-0 flex-col gap-6", className)}
      {...props}
    >
      {header ? (
        <div
          data-slot="page-skeleton-header"
          className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-8 w-52" />
            <Skeleton className="h-4 w-96 max-w-full" />
          </div>
          {actions ? <Skeleton className="h-8 w-28 shrink-0" /> : null}
        </div>
      ) : null}
      {layout === "cards" ? (
        <div
          data-slot="page-skeleton-body"
          className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", header && "border-t pt-5")}
        >
          {items.map((index) => (
            <Skeleton key={index} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div
          data-slot="page-skeleton-body"
          className={cn("flex flex-col gap-3", header && "border-t pt-5")}
        >
          {items.map((index) => (
            <Skeleton key={index} className="h-12 w-full" />
          ))}
        </div>
      )}
    </div>
  );
}

type PageLoadingProps = PageSkeletonProps & {
  /** The status's accessible name. Default: the `loading` string ("Loading"). */
  label?: string;
};

/**
 * A page that is loading: `PageSkeleton` as a status named "Loading", to render in place of the
 * page (or under a `PageHeader` with `header={false}`) until its data is there.
 */
function PageLoading({ label, ...props }: PageLoadingProps) {
  const strings = useStrings();
  return (
    <PageSkeleton
      data-slot="page-loading"
      role="status"
      aria-label={label ?? strings.loading}
      {...props}
    />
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

/** The data of each query of a tuple of queries, in the same order. */
type QueryData<Q extends readonly QueryLike<unknown>[]> = {
  [K in keyof Q]: Q[K] extends QueryLike<infer T> ? T : never;
};

/**
 * Several queries as one, for a view built from more than one of them. There is data once every
 * query has some: the tuple of their data, or what `merge` makes of it. Until then the result
 * is pending while a query without data still loads, and failed with the first error otherwise.
 * `refetch` reloads all of them.
 */
function mergeQueries<const Q extends readonly QueryLike<unknown>[]>(
  queries: Q,
): QueryLike<QueryData<Q>>;
function mergeQueries<const Q extends readonly QueryLike<unknown>[], R>(
  queries: Q,
  merge: (...data: QueryData<Q>) => R,
): QueryLike<R>;
function mergeQueries(
  queries: readonly QueryLike<unknown>[],
  merge?: (...data: unknown[]) => unknown,
): QueryLike<unknown> {
  const refetch = () => Promise.all(queries.map((query) => query.refetch?.()));
  if (queries.every((query) => query.data !== undefined)) {
    const data = queries.map((query) => query.data);
    return { data: merge ? merge(...data) : data, error: undefined, isPending: false, refetch };
  }
  const isPending = queries.some((query) => query.data === undefined && query.isPending);
  const failed = queries.find((query) => query.data === undefined && Boolean(query.error));
  return { data: undefined, error: isPending ? undefined : failed?.error, isPending, refetch };
}

type QueryStateStrings = {
  /** Screen reader text while the query is pending. */
  loadingLabel?: string;
  /**
   * Shown while the query is pending instead of the spinner: the view's own skeleton. The
   * `loadingLabel` is still announced.
   */
  loading?: ReactNode;
  errorTitle?: ReactNode;
  /** Shown when the error is not an `Error` with a message. */
  fallbackErrorMessage?: ReactNode;
  retryLabel?: ReactNode;
};

type QueryStateProps<T> = QueryStateStrings & {
  query: QueryLike<T>;
  queries?: undefined;
  children: (data: T) => ReactNode;
};

type QueriesStateProps<Q extends readonly QueryLike<unknown>[]> = QueryStateStrings & {
  /**
   * Several queries the view needs: it loads until each has data, fails with the first error,
   * and Retry reloads all of them. The children get the data in the same order.
   */
  queries: Q;
  query?: undefined;
  children: (...data: QueryData<Q>) => ReactNode;
};

/**
 * Renders the loading and error states of a query (TanStack Query's result fits), and the content
 * once data is there. A failed query shows `ErrorState`, with a Retry button when it has
 * `refetch`. Pass `loading` for a skeleton instead of the spinner, and `queries` instead of
 * `query` for a view built from several.
 */
function QueryState<T>(props: QueryStateProps<T>): ReactNode;
function QueryState<const Q extends readonly QueryLike<unknown>[]>(
  props: QueriesStateProps<Q>,
): ReactNode;
function QueryState({
  query: single,
  queries,
  children,
  loading,
  loadingLabel: loadingLabelProp,
  errorTitle,
  fallbackErrorMessage,
  retryLabel,
}: QueryStateStrings & {
  query?: QueryLike<unknown> | undefined;
  queries?: readonly QueryLike<unknown>[] | undefined;
  children: (...data: never[]) => ReactNode;
}) {
  const strings = useStrings();
  const loadingLabel = loadingLabelProp ?? strings.loading;
  const query: QueryLike<unknown> = queries
    ? mergeQueries(queries)
    : (single ?? { data: undefined, error: undefined, isPending: true });
  if (query.error) {
    const { refetch } = query;
    return (
      <ErrorState
        title={errorTitle}
        message={
          query.error instanceof Error && query.error.message
            ? query.error.message
            : (fallbackErrorMessage ?? strings.errorMessage)
        }
        retryLabel={retryLabel}
        {...(refetch ? { retry: () => void refetch() } : {})}
      />
    );
  }
  if (query.isPending || query.data === undefined) {
    if (loading != null) {
      return (
        <>
          <span data-slot="query-state-loading" role="status" className="sr-only">
            {loadingLabel}
          </span>
          {loading}
        </>
      );
    }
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
  const render = children as (...data: unknown[]) => ReactNode;
  return <>{queries ? render(...(query.data as unknown[])) : render(query.data)}</>;
}

export {
  EmptyState,
  mergeQueries,
  Page,
  PageHeader,
  PageLoading,
  PageSkeleton,
  QueryState,
  type PageHeaderProps,
  type PageLoadingProps,
  type PageProps,
  type PageSkeletonProps,
  type QueryData,
  type QueryLike,
};
