"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useMemo } from "react";
const numberFormat = new Intl.NumberFormat("en-US");
/** The English strings every component uses without a `StringsProvider`. */
export const defaultStrings = {
    loading: "Loading",
    close: "Close",
    cancel: "Cancel",
    confirm: "Delete",
    save: "Save",
    done: "Done",
    errorTitle: "Couldn’t load this view",
    errorMessage: "Something went wrong.",
    retry: "Retry",
    search: "Search",
    clearSearch: "Clear search",
    clear: "Clear",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Could not copy to the clipboard",
    typing: "Typing",
    upload: "Upload",
    previous: "Previous",
    next: "Next",
    previousPage: "Go to previous page",
    nextPage: "Go to next page",
    morePages: "More pages",
    pagination: "Pagination",
    noResults: "No results",
    pageRange: (from, to, total) => `${numberFormat.format(from)}–${numberFormat.format(to)} of ${numberFormat.format(total)}`,
    pageOf: (page, pages) => `${numberFormat.format(page)} / ${numberFormat.format(pages)}`,
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    more: "More",
    sidebar: "Sidebar",
    sidebarDescription: "Displays the mobile sidebar.",
    toggleSidebar: "Toggle Sidebar",
    openSidebar: "Open sidebar",
    collapseSidebar: "Collapse sidebar",
    jumpToLatest: "Jump to latest",
    jumpToStart: "Jump to start",
    scrollToEnd: "Scroll to end",
    scrollToStart: "Scroll to start",
    skip: "Skip",
    submit: "Submit",
    commandTitle: "Command Palette",
    commandDescription: "Search for a command to run...",
    profileName: "User",
    modelPicker: {},
};
const StringsContext = createContext(defaultStrings);
/**
 * Replaces the components' default strings inside it; strings it leaves out keep the outer
 * provider's (or the English defaults). A prop on a component still wins. `modelPicker` is
 * merged key by key too, and so are its `levels`.
 *
 * ```tsx
 * <StringsProvider strings={{ loading: "Laden", pageRange: (from, to, total) => `${from}–${to} von ${total}` }}>
 *   <App />
 * </StringsProvider>
 * ```
 *
 * Pass a stable object (a module constant, or `useMemo` for strings that depend on the
 * locale): a new object re-renders every component that reads the strings. It can hold
 * functions, so in a React Server Components app render it from a client component.
 */
export function StringsProvider({ strings, children, }) {
    const outer = useContext(StringsContext);
    const value = useMemo(() => mergeStrings(outer, strings), [outer, strings]);
    return _jsx(StringsContext.Provider, { value: value, children: children });
}
/** `base` with the strings of `overrides` that are set. */
export function mergeStrings(base, overrides) {
    const merged = { ...base, modelPicker: { ...base.modelPicker } };
    for (const [key, value] of Object.entries(overrides)) {
        if (value === undefined)
            continue;
        if (key === "modelPicker") {
            const picker = value;
            const levels = merged.modelPicker.levels || picker.levels
                ? { levels: { ...merged.modelPicker.levels, ...picker.levels } }
                : {};
            merged.modelPicker = { ...merged.modelPicker, ...picker, ...levels };
        }
        else {
            merged[key] = value;
        }
    }
    return merged;
}
/** The strings in effect: the nearest `StringsProvider`'s, else `defaultStrings`. */
export function useStrings() {
    return useContext(StringsContext);
}
