import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
function Page({ title, description, actions, children, }) {
    useDocumentTitle(typeof title === "string" ? title : null);
    return (_jsxs("div", { "data-slot": "page", className: "flex w-full min-w-0 flex-col gap-6", children: [_jsxs("header", { "data-slot": "page-header", className: "flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between", children: [_jsxs("div", { className: "flex min-w-0 flex-col gap-1", children: [_jsx("h1", { className: "text-2xl font-semibold tracking-tight", children: title }), description ? (_jsx("p", { className: "max-w-3xl text-sm text-pretty text-muted-foreground", children: description })) : null] }), actions ? (_jsx("div", { "data-slot": "page-actions", className: "flex shrink-0 flex-wrap items-center gap-2", children: actions })) : null] }), children] }));
}
/**
 * A dashed box with an icon, a title, an optional description and an optional action, for lists
 * with nothing in them yet. Built on `Empty`; the class overrides keep its compact look.
 */
function EmptyState({ icon: Icon, title, description, action, }) {
    return (_jsxs(Empty, { "data-slot": "empty-state", className: "w-auto flex-initial gap-3 rounded-xl border text-wrap", children: [_jsxs(EmptyHeader, { className: "max-w-none gap-1", children: [_jsx(EmptyMedia, { children: _jsx(Icon, { className: "size-8 text-muted-foreground", "aria-hidden": true }) }), _jsx(EmptyTitle, { className: "text-base tracking-normal", children: title }), description ? (_jsx(EmptyDescription, { className: "text-sm", children: description })) : null] }), action] }));
}
/**
 * Renders the loading and error states of a query (TanStack Query's result fits), and the content
 * once data is there. A failed query shows `ErrorState`, with a Retry button when it has
 * `refetch`.
 */
function QueryState({ query, children, loadingLabel = "Loading", errorTitle = "Couldn’t load this view", fallbackErrorMessage = "Something went wrong.", retryLabel = "Retry", }) {
    if (query.error) {
        const { refetch } = query;
        return (_jsx(ErrorState, { title: errorTitle, message: query.error instanceof Error && query.error.message
                ? query.error.message
                : fallbackErrorMessage, retryLabel: retryLabel, ...(refetch ? { retry: () => void refetch() } : {}) }));
    }
    if (query.isPending || query.data === undefined) {
        return (_jsxs("div", { "data-slot": "query-state-loading", className: "flex justify-center p-12 text-muted-foreground", role: "status", children: [_jsx(Spinner, { className: "size-5", role: undefined, "aria-label": undefined, "aria-hidden": true }), _jsx("span", { className: "sr-only", children: loadingLabel })] }));
    }
    return _jsx(_Fragment, { children: children(query.data) });
}
export { EmptyState, Page, QueryState };
