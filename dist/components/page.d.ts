import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IconComponent } from "@konvotech/sutlac-icons";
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
declare function PageHeader({ title, description, actions, className, ...props }: PageHeaderProps): import("react").JSX.Element;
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
declare function Page({ title, description, actions, children, header, className }: PageProps): import("react").JSX.Element;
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
declare function PageSkeleton({ rows, layout, header, actions, className, ...props }: PageSkeletonProps): import("react").JSX.Element;
type PageLoadingProps = PageSkeletonProps & {
    /** The status's accessible name. Default: the `loading` string ("Loading"). */
    label?: string;
};
/**
 * A page that is loading: `PageSkeleton` as a status named "Loading", to render in place of the
 * page (or under a `PageHeader` with `header={false}`) until its data is there.
 */
declare function PageLoading({ label, ...props }: PageLoadingProps): import("react").JSX.Element;
/**
 * A dashed box with an icon, a title, an optional description and an optional action, for lists
 * with nothing in them yet. Built on `Empty`; the class overrides keep its compact look.
 */
declare function EmptyState({ icon: Icon, title, description, action, }: {
    icon: IconComponent;
    title: string;
    description?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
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
declare function mergeQueries<const Q extends readonly QueryLike<unknown>[]>(queries: Q): QueryLike<QueryData<Q>>;
declare function mergeQueries<const Q extends readonly QueryLike<unknown>[], R>(queries: Q, merge: (...data: QueryData<Q>) => R): QueryLike<R>;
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
declare function QueryState<T>(props: QueryStateProps<T>): ReactNode;
declare function QueryState<const Q extends readonly QueryLike<unknown>[]>(props: QueriesStateProps<Q>): ReactNode;
export { EmptyState, mergeQueries, Page, PageHeader, PageLoading, PageSkeleton, QueryState, type PageHeaderProps, type PageLoadingProps, type PageProps, type PageSkeletonProps, type QueryData, type QueryLike, };
