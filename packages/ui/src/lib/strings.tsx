"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

import type { ModelPickerLabels } from "../components/model-picker.js";

const numberFormat = new Intl.NumberFormat("en-US");

/**
 * The default user-facing strings of the components: button labels, screen reader text, toasts.
 * A prop on a component always wins over these; `StringsProvider` replaces the defaults for every
 * component inside it, so an app localises them once instead of per call.
 */
export type Strings = {
  /** Spinner, FullPageSpinner, QueryState, PageLoading and ComboboxInput while loading. */
  loading: string;
  /** The close buttons of DialogContent, DialogFooter and SheetCloseButton (SheetContent). */
  close: string;
  /** The cancel buttons of ConfirmDialog and PromptDialog. */
  cancel: string;
  /** ConfirmDialog's confirm button. */
  confirm: string;
  /** PromptDialog's submit button. */
  save: string;
  /** ResponsivePicker's drawer button. */
  done: string;
  /** ErrorState's and QueryState's title. */
  errorTitle: string;
  /** QueryState's message for an error that is not an `Error` with a message. */
  errorMessage: string;
  /** ErrorState's and QueryState's retry button. */
  retry: string;
  /** SearchField's accessible name. */
  search: string;
  /** SearchField's clear button. */
  clearSearch: string;
  /** ComboboxInput's and ComboboxClear's clear button. */
  clear: string;
  /** CopyValue's tooltip and CodeBlock's copy button. */
  copy: string;
  /** The toast (CopyValue) and announcement (CodeBlock) once a value is copied. */
  copied: string;
  /** CopyValue's toast when the browser refuses the clipboard. */
  copyFailed: string;
  /** TypingIndicator's announcement. */
  typing: string;
  /** FileButton's text. */
  upload: string;
  /** The previous buttons of PaginationPrevious, RangePagination and QuestionnairePrevious. */
  previous: string;
  /** The next buttons of PaginationNext, RangePagination and QuestionnaireNext. */
  next: string;
  /** PaginationPrevious's accessible name. */
  previousPage: string;
  /** PaginationNext's accessible name. */
  nextPage: string;
  /** PaginationEllipsis's screen reader text. */
  morePages: string;
  /** The `nav` landmark of Pagination and RangePagination. */
  pagination: string;
  /** RangePagination when there is nothing to page through. */
  noResults: string;
  /** RangePagination's range: "1–20 of 143". */
  pageRange: (from: number, to: number, total: number) => string;
  /** RangePagination's position: "1 / 8". */
  pageOf: (page: number, pages: number) => string;
  /** Carousel's buttons. */
  previousSlide: string;
  nextSlide: string;
  /** BreadcrumbEllipsis's screen reader text. */
  more: string;
  /** The phone drawer's title and description (Sidebar), for screen readers. */
  sidebar: string;
  sidebarDescription: string;
  /** SidebarRail's accessible name. */
  toggleSidebar: string;
  /** SidebarTrigger's accessible name. */
  openSidebar: string;
  collapseSidebar: string;
  /** MessageScrollerButton's visible label (`appearance="label"`). */
  jumpToLatest: string;
  jumpToStart: string;
  /** MessageScrollerButton's accessible name (`appearance="icon"`). */
  scrollToEnd: string;
  scrollToStart: string;
  /** QuestionnaireSkip and QuestionnaireSubmit. */
  skip: string;
  submit: string;
  /** CommandDialog's title and description, for screen readers. */
  commandTitle: string;
  commandDescription: string;
  /** ProfileAvatar's name and seed for someone without a name. */
  profileName: string;
  /**
   * ModelPicker's strings, including `levels`, the names of the reasoning levels ("Low",
   * "High", …); its `labels` prop wins over these, level by level.
   */
  modelPicker: Partial<ModelPickerLabels>;
};

/** The English strings every component uses without a `StringsProvider`. */
export const defaultStrings: Strings = {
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
  pageRange: (from, to, total) =>
    `${numberFormat.format(from)}–${numberFormat.format(to)} of ${numberFormat.format(total)}`,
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

const StringsContext = createContext<Strings>(defaultStrings);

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
export function StringsProvider({
  strings,
  children,
}: {
  strings: Partial<Strings>;
  children?: ReactNode;
}) {
  const outer = useContext(StringsContext);
  const value = useMemo(() => mergeStrings(outer, strings), [outer, strings]);
  return <StringsContext.Provider value={value}>{children}</StringsContext.Provider>;
}

/** `base` with the strings of `overrides` that are set. */
export function mergeStrings(base: Strings, overrides: Partial<Strings>): Strings {
  const merged: Strings = { ...base, modelPicker: { ...base.modelPicker } };
  for (const [key, value] of Object.entries(overrides) as [keyof Strings, unknown][]) {
    if (value === undefined) continue;
    if (key === "modelPicker") {
      const picker = value as Partial<ModelPickerLabels>;
      const levels =
        merged.modelPicker.levels || picker.levels
          ? { levels: { ...merged.modelPicker.levels, ...picker.levels } }
          : {};
      merged.modelPicker = { ...merged.modelPicker, ...picker, ...levels };
    } else {
      (merged as Record<string, unknown>)[key] = value;
    }
  }
  return merged;
}

/** The strings in effect: the nearest `StringsProvider`'s, else `defaultStrings`. */
export function useStrings(): Strings {
  return useContext(StringsContext);
}
