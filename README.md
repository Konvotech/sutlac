# @konvotech/sutlac

Konvotech's shared React components: shadcn (style `base-vega`) on
[Base UI](https://base-ui.com) and Tailwind CSS v4, with the design tokens they use. Full
documentation (installing, optional peers, adding components, releases) is in the
[repository README](https://github.com/Konvotech/sutlac#readme).

## Install

Installed from the `ui-v<version>` git tag of this repository, which also brings in
`@konvotech/sutlac-icons` from `icons-v<version>`:

```sh
npm install "git+https://github.com/Konvotech/sutlac.git#ui-v0.4.0" \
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

accordion, alert, alert-dialog, aspect-ratio, attachment, avatar, badge, brand-icon, breadcrumb, bubble, button,
button-group, calendar, card, carousel, chart, checkbox, code-block, collapsible, combobox, command,
context-menu, dialog, direction, drawer, dropdown-menu, empty, field, hover-card, input,
input-group, input-otp, item, kbd, label, marker, menubar, message, message-scroller, model-picker,
native-select, navigation-menu, pagination, popover, profile-avatar, progress, questionnaire,
radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner,
spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip, trace.

`<Toaster />` takes the sonner `theme` prop (`"system"` by default) instead of reading
next-themes, and measures its `offset` / `mobileOffset` from the safe area
(`env(safe-area-inset-*)`), so toasts clear the notch in an installed PWA; `safeArea={false}` turns
that off.

`components/brand-icon` has `HarnessIcon` (`harness="claude-code" | "opencode" | "arf"`, and
`"claude"` as an alias of `"claude-code"`) and
`VendorIcon` (`vendor="anthropic" | "openai" | "google" | …`): the brand's logo from
`@konvotech/sutlac-icons/brands` in its brand colour, or in `text-foreground` when it has none or
with `colored={false}`, and a monogram for unknown ids.

0.4.0 added, all optional: `MessageScroller` follows new content when the user scrolls towards
the end while already there, `useMessageScroller().atEnd`, and `scrollbar`, `fade`, `gap` and
`appearance="label"` props; `ModelPicker` model `icon`s, `groups` with disabled entries and a
`Drawer` layout on phones; `ButtonGroup shape="pill"`; `Alert variant="warning"`; a pressed
`Toggle` state that shows on every surface; the phone `Sidebar` as a swipeable `Drawer`. See the
[repository README](https://github.com/Konvotech/sutlac#additions-to-the-components).

### App composites

Built from the components above, for app pages and forms (ported from lahmacun):

| Entry                          | Exports                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `components/page`              | `Page` (header with title, description, actions), `EmptyState`, `QueryState` |
| `components/error-state`       | `ErrorState` (a message and an optional Retry button)                        |
| `components/confirm-dialog`    | `ConfirmDialog` (alert dialog; async `onConfirm`, optional `trigger`)        |
| `components/form-field`        | `TextField`, `TextAreaField`, `FormError`                                    |
| `components/full-page-spinner` | `FullPageSpinner`                                                            |
| `hooks/use-document-title`     | `useDocumentTitle`, `DocumentTitleProvider`, `formatDocumentTitle`           |

`Page` names the browser tab after a string `title`. Wrap the app in
`<DocumentTitleProvider suffix="Acme">` to get "Files · Acme"; without it the tab shows the bare
title. User-facing strings ("Loading", "Retry", "Cancel", …) are props with English defaults.

## Licence

Proprietary: copyright Konvotech, all rights reserved; see `LICENSE`. The shadcn components (not
the app composites) are derived from shadcn/ui (MIT); see `THIRD_PARTY_NOTICES.md`.
