import type { ReactNode } from "react";
import type { IconComponent } from "@konvotech/sutlac-icons";
/**
 * Standard page frame: a header of title, description, and actions, ruled off from the content.
 * The window around it (an app shell, a console) supplies the margins.
 *
 * A string `title` also names the browser tab while the page is mounted (see
 * `useDocumentTitle`; wrap the app in `DocumentTitleProvider` to append the product name).
 */
declare function Page({ title, description, actions, children, }: {
    title: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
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
/**
 * Renders the loading and error states of a query (TanStack Query's result fits), and the content
 * once data is there. A failed query shows `ErrorState`, with a Retry button when it has
 * `refetch`.
 */
declare function QueryState<T>({ query, children, loadingLabel, errorTitle, fallbackErrorMessage, retryLabel, }: {
    query: QueryLike<T>;
    children: (data: T) => ReactNode;
    /** Screen reader text while the query is pending. */
    loadingLabel?: string;
    errorTitle?: ReactNode;
    /** Shown when the error is not an `Error` with a message. */
    fallbackErrorMessage?: ReactNode;
    retryLabel?: ReactNode;
}): import("react").JSX.Element;
export { EmptyState, Page, QueryState, type QueryLike };
