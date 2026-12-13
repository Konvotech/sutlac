import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useDocumentTitle } from "../hooks/use-document-title.js";
import { cn } from "../lib/utils.js";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty.js";
import { ErrorState } from "./error-state.js";
import { Spinner } from "./spinner.js";
/**
 * Standard page frame: a header of title, description, and actions, ruled off from the content.
 * The window around it (an app shell, a console) supplies the margins. `header={false}` renders
 * only the body, for apps whose shell has the header; `header={<AppHeader />}` puts the app's own
 * header in its place.
 *
 * A string `title` also names the browser tab while the page is mounted (see
 * `useDocumentTitle`; wrap the app in `DocumentTitleProvider` to append the product name).
 */
function Page({ title, description, actions, children, header = true, className }) {
    useDocumentTitle(typeof title === "string" ? title : null);
    return (_jsxs("div", { "data-slot": "page", "data-header": header === true ? "page" : header === false ? "none" : "custom", className: cn("flex w-full min-w-0 flex-col gap-6", className), children: [header === true ? (_jsxs("header", { "data-slot": "page-header", className: "flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between", children: [_jsxs("div", { className: "flex min-w-0 flex-col gap-1", children: [_jsx("h1", { className: "text-2xl font-semibold tracking-tight", children: title }), description ? (_jsx("p", { className: "max-w-3xl text-sm text-pretty text-muted-foreground", children: description })) : null] }), actions ? (_jsx("div", { "data-slot": "page-actions", className: "flex shrink-0 flex-wrap items-center gap-2", children: actions })) : null] })) : header === false ? null : (header), children] }));
}
/**
 * A dashed box with an icon, a title, an optional description and an optional action, for lists
 * with nothing in them yet. Built on `Empty`; the class overrides keep its compact look.
 */
function EmptyState({ icon: Icon, title, description, action, }) {
    return (_jsxs(Empty, { "data-slot": "empty-state", className: "w-auto flex-initial gap-3 rounded-xl border text-wrap", children: [_jsxs(EmptyHeader, { className: "max-w-none gap-1", children: [_jsx(EmptyMedia, { children: _jsx(Icon, { className: "size-8 text-muted-foreground", "aria-hidden": true }) }), _jsx(EmptyTitle, { className: "text-base tracking-normal", children: title }), description ? (_jsx(EmptyDescription, { className: "text-sm", children: description })) : null] }), action] }));
}
function mergeQueries(queries, merge) {
    const refetch = () => Promise.all(queries.map((query) => query.refetch?.()));
    if (queries.every((query) => query.data !== undefined)) {
        const data = queries.map((query) => query.data);
        return { data: merge ? merge(...data) : data, error: undefined, isPending: false, refetch };
    }
    const isPending = queries.some((query) => query.data === undefined && query.isPending);
    const failed = queries.find((query) => query.data === undefined && Boolean(query.error));
    return { data: undefined, error: isPending ? undefined : failed?.error, isPending, refetch };
}
function QueryState({ query: single, queries, children, loading, loadingLabel = "Loading", errorTitle = "Couldn’t load this view", fallbackErrorMessage = "Something went wrong.", retryLabel = "Retry", }) {
    const query = queries
        ? mergeQueries(queries)
        : (single ?? { data: undefined, error: undefined, isPending: true });
    if (query.error) {
        const { refetch } = query;
        return (_jsx(ErrorState, { title: errorTitle, message: query.error instanceof Error && query.error.message
                ? query.error.message
                : fallbackErrorMessage, retryLabel: retryLabel, ...(refetch ? { retry: () => void refetch() } : {}) }));
    }
    if (query.isPending || query.data === undefined) {
        if (loading != null) {
            return (_jsxs(_Fragment, { children: [_jsx("span", { "data-slot": "query-state-loading", role: "status", className: "sr-only", children: loadingLabel }), loading] }));
        }
        return (_jsxs("div", { "data-slot": "query-state-loading", className: "flex justify-center p-12 text-muted-foreground", role: "status", children: [_jsx(Spinner, { className: "size-5", role: undefined, "aria-label": undefined, "aria-hidden": true }), _jsx("span", { className: "sr-only", children: loadingLabel })] }));
    }
    const render = children;
    return _jsx(_Fragment, { children: queries ? render(...query.data) : render(query.data) });
}
export { EmptyState, mergeQueries, Page, QueryState, };
