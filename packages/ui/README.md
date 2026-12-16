# @konvotech/sutlac

Konvotech's shared React components: shadcn (style `base-vega`) on
[Base UI](https://base-ui.com) and Tailwind CSS v4, with the design tokens they use. Full
documentation (installing, optional peers, adding components, releases) is in the
[repository README](https://github.com/Konvotech/sutlac#readme).

## Install

Installed from the `ui-v<version>` git tag of this repository, which also brings in
`@konvotech/sutlac-icons` from `icons-v<version>`:

```sh
npm install "git+https://github.com/Konvotech/sutlac.git#ui-v0.7.0" \
  @base-ui/react react react-dom sonner tailwindcss tw-animate-css
```

The repository is public, so no credentials are needed.

Optional peers: `cmdk` (command, model-picker), `recharts` (chart), `@outpacelabs/avatars`
(profile-avatar), `@shadcn/react` (message-scroller, questionnaire), `react-day-picker` (calendar),
`embla-carousel-react` (carousel), `input-otp` (input-otp), `react-resizable-panels` (resizable),
`shiki` (code-block), `@fontsource-variable/inter` (fonts/inter.css).

## CSS

Replace `@import "tailwindcss"` in the app stylesheet with:

```css
@import "@konvotech/sutlac/fonts/inter.css"; /* optional */
@import "@konvotech/sutlac/styles.css";
@import "@konvotech/sutlac/scrollbars.css"; /* optional */
```

`styles.css` imports Tailwind, `tw-animate-css`, `shadcn.css` (a vendored copy of
`shadcn/tailwind.css`, so the `shadcn` CLI is not needed) and `theme.css`, and adds
an `@source` for this package's `dist` so Tailwind generates the component classes from
`node_modules`. Dark mode follows a `dark` class on an ancestor such as `<html>`.

Override any token after the import:

```css
:root {
  --primary: oklch(0.55 0.2 260);
  --radius: 0.5rem;
}
.dark {
  --primary: oklch(0.7 0.15 260);
}
```

## Components

```tsx
import { Button } from "@konvotech/sutlac/components/button";
import { cn } from "@konvotech/sutlac/utils";
import { useIsMobile } from "@konvotech/sutlac/hooks/use-mobile";
```

accordion, alert, alert-dialog, aspect-ratio, attachment, avatar, badge, brand-icon, breadcrumb,
bubble, button, button-group, calendar, card, carousel, chart, checkbox, code-block, collapsible,
combobox, command, context-menu, copy-value, description-list, dialog, direction, drawer,
dropdown-menu, empty, field, hover-card, input, input-group, input-otp, item, kbd, label, marker,
menubar, message, message-scroller, model-picker, native-select, navigation-menu, pagination,
popover, profile-avatar, progress, questionnaire, radio-group, resizable, responsive-picker,
scroll-area, search-field, select, separator, sheet, sidebar, skeleton, slider, sonner, spinner,
status-glyph, switch, table, tabs, textarea, toggle, toggle-group, tooltip, trace,
typing-indicator.

`<Toaster />` takes the sonner `theme` prop (`"system"` by default) instead of reading
next-themes, and measures its `offset` / `mobileOffset` from the safe area
(`env(safe-area-inset-*)`), so toasts clear the notch in an installed PWA; `safeArea={false}` turns
that off.

`components/brand-icon` has `HarnessIcon` (`harness="claude-code" | "opencode" | "arf"`, and
`"claude"` as an alias of `"claude-code"`) and
`VendorIcon` (`vendor="anthropic" | "openai" | "google" | …`): the brand's logo from
`@konvotech/sutlac-icons/brands` in its brand colour, or in `text-foreground` when it has none or
with `colored={false}`, and a monogram for unknown ids.

0.7.0 added, all optional: `Table frame={false}` and `containerClassName`, and
`TableHeader variant="caps"`; `backdrop="always"` on `DialogContent`, `AlertDialogContent`,
`SheetContent`, `ConfirmDialog` and `PromptDialog` for a dialog nested in another; the
`ModelPicker` reasoning level names in `StringsProvider` (`modelPicker.levels`, or
`labels.levels`). It also fixes tooltip taps that closed again in Chromium, and contains the
overscroll of the `Select` listbox. See the
[repository README](https://github.com/Konvotech/sutlac#070).

0.6.0 added, all optional: `StringsProvider` (`lib/strings`) for the components' default
strings; `PageHeader`, `PageLoading` and `PageSkeleton` in `components/page`; the
`range-pagination`, `prompt-dialog` and `file-button` components; `ProfileAvatar imageUrl`,
`className` and `fallbackName`; `SearchField landmark={false}`; the `Eye` icon. See the
[repository README](https://github.com/Konvotech/sutlac#060).

0.5.1 added, all optional: `MessageScroller` never scrolls sideways; `sr-only` is pinned to its
containing block's start corner in `styles.css`; `Page header={false}`; `Badge size="lg"` and
the `merged` and `warm` tones (with their tokens); `ModelPicker groupLocked` /
`groupLockedReason`; `ResizablePanel openSize`. See the
[repository README](https://github.com/Konvotech/sutlac#051).

0.5.0 added, all optional: the `description-list`, `copy-value`, `search-field`,
`responsive-picker`, `typing-indicator` and `status-glyph` components; `SidebarProvider` cookie,
`defaultOpen={{ minWidth }}` and shortcut options; `useMediaQuery`; `TabsList scrollable`;
`DrawerContent fitSnapPoint` and `DrawerBody`; tooltips that open on tap; a five-hue chart
palette; `ToggleGroup type="single"`; `ItemLink`; status `Badge`s with a `dot`; `SheetContent size`;
`ResizablePanel open` / `maximized`; `QueryState loading` / `queries`; `CodeBlockContent highlight`;
and more. See the
[repository README](https://github.com/Konvotech/sutlac#050).

0.4.0 added, all optional: `MessageScroller` follows new content when the user scrolls towards
the end while already there, `useMessageScroller().atEnd`, and `scrollbar`, `fade`, `gap` and
`appearance="label"` props; `ModelPicker` model `icon`s, `groups` with disabled entries and a
`Drawer` layout on phones; `ButtonGroup shape="pill"`; `Alert variant="warning"`; a pressed
`Toggle` state that shows on every surface; the phone `Sidebar` as a swipeable `Drawer`. See the
[repository README](https://github.com/Konvotech/sutlac#additions-to-the-components).

### App composites

Built from the components above, for app pages and forms (ported from lahmacun):

| Entry                          | Exports                                                                                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `components/page`              | `Page` (header with title, description, actions, or `header={false}`), `PageHeader`, `PageLoading`, `PageSkeleton`, `EmptyState`, `QueryState` |
| `components/error-state`       | `ErrorState` (a message and an optional Retry button)                                                                                          |
| `components/confirm-dialog`    | `ConfirmDialog` (alert dialog; async `onConfirm`, optional `trigger`)                                                                          |
| `components/prompt-dialog`     | `PromptDialog` (one labelled field; async `onSubmit`, optional `trigger`)                                                                      |
| `components/range-pagination`  | `RangePagination` ("1–20 of 143", previous/next), `getPageRange`                                                                               |
| `components/file-button`       | `FileButton` (a `Button` that opens the file picker)                                                                                           |
| `components/form-field`        | `TextField`, `TextAreaField`, `FormError`                                                                                                      |
| `components/full-page-spinner` | `FullPageSpinner`                                                                                                                              |
| `hooks/use-document-title`     | `useDocumentTitle`, `DocumentTitleProvider`, `formatDocumentTitle`                                                                             |
| `lib/strings`                  | `StringsProvider`, `useStrings`, `defaultStrings`, `Strings`                                                                                   |

`Page` names the browser tab after a string `title`. Wrap the app in
`<DocumentTitleProvider suffix="Acme">` to get "Files · Acme"; without it the tab shows the bare
title. User-facing strings ("Loading", "Retry", "Cancel", …) are props with English defaults;
`<StringsProvider strings={{ loading: "Laden", … }}>` replaces the defaults for every component
inside it, and a prop still wins.

## Licence

Proprietary: copyright Konvotech, all rights reserved; see `LICENSE`. The shadcn components (not
the app composites) are derived from shadcn/ui (MIT); see `THIRD_PARTY_NOTICES.md`.
