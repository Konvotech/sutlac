# sutlac

Konvotech's shared UI library. One copy of the shadcn components (style `base-vega`, built on
[Base UI](https://base-ui.com) and Tailwind CSS v4) and the icon set, installed as packages by
baklava, golem and lahmacun instead of each repository keeping its own drifting copy.

The components and icons come from baklava (`packages/ui/src/components/ui` and `packages/icons`),
which is the source of truth for v0.1.0.

| Package                                         | Contents                                                                   |
| ----------------------------------------------- | -------------------------------------------------------------------------- |
| [`@konvotech/sutlac`](packages/ui)              | React components, `cn`, hooks, and the theme and Tailwind CSS.             |
| [`@konvotech/sutlac-icons`](packages/icons)     | Typed React icon components (Stratis UI Icons, CC BY 4.0) and brand logos. |
| [`playground`](apps/playground) (not published) | Vite app that renders every component from the built packages.             |

## Install

The packages are installed straight from this public repository as git dependencies: no registry,
token or other credentials. Every release has two tags whose commits hold only the prebuilt
package at the root (`package.json`, `dist`, CSS, README, licence files): `ui-vX.Y.Z` for
`@konvotech/sutlac` and `icons-vX.Y.Z` for `@konvotech/sutlac-icons`. Nothing is built on install.

```sh
npm install "git+https://github.com/Konvotech/sutlac.git#ui-v0.7.0" \
  @base-ui/react react react-dom sonner tailwindcss tw-animate-css
```

The ui package depends on `git+https://github.com/Konvotech/sutlac.git#icons-v0.7.0`, so the icons
come with it. `npm install` and `pnpm add` (9 and 10) both save the GitHub shorthand; writing the
`git+https://…` form by hand works too:

```json
"dependencies": {
  "@konvotech/sutlac": "github:Konvotech/sutlac#ui-v0.7.0"
}
```

If the app imports `@konvotech/sutlac-icons` itself, also add
`"@konvotech/sutlac-icons": "github:Konvotech/sutlac#icons-v0.7.0"` with the same version. pnpm
requires this; with npm it only makes the dependency explicit.

**Upgrade** by changing the tag (`#ui-v0.7.0` → `#ui-v0.8.0`, and `#icons-v…` if you declared it)
and running `npm install` / `pnpm install`.

### What the install needs

- **Resolving a tag** (the first install, or after changing the tag) runs `git ls-remote` against
  `https://github.com/Konvotech/sutlac.git`, so `git` has to be on the `PATH`. No credentials or
  git configuration are needed.
- **Installing from the lockfile** (`npm ci`, `pnpm install --frozen-lockfile`) downloads the
  locked commits as tarballs from `codeload.github.com` over HTTPS and does not run `git`. npm
  records `git+ssh://git@github.com/Konvotech/sutlac.git#<commit>` in `package-lock.json` but
  still fetches the tarball; pnpm records the `codeload.github.com` tarball URL. So a Docker build
  stage that only runs `npm ci` or `pnpm install --frozen-lockfile` works on `node:24-slim` or
  Alpine without installing git, given HTTPS access to `codeload.github.com`. (A pnpm lockfile
  written while the repository was private records a git resolution, `type: git`, which still
  clones with `git`; reinstall the sutlac entries once to switch it to tarballs.)

Checked with npm 11, pnpm 9.15 and pnpm 10.34 in an empty `HOME` with `GIT_TERMINAL_PROMPT=0`:
fresh installs succeed with `git` on the `PATH` and fail without it; lockfile installs succeed
without `git`.

### Peers

Optional peers, only needed for the components that use them:

| Peer                         | Needed by                                                          |
| ---------------------------- | ------------------------------------------------------------------ |
| `cmdk`                       | `command`, `model-picker`                                          |
| `recharts`                   | `chart`                                                            |
| `@outpacelabs/avatars`       | `profile-avatar`                                                   |
| `@shadcn/react`              | `message-scroller`, `questionnaire` (0.3 or later)                 |
| `react-day-picker`           | `calendar`                                                         |
| `embla-carousel-react`       | `carousel`                                                         |
| `input-otp`                  | `input-otp`                                                        |
| `react-resizable-panels`     | `resizable`                                                        |
| `shiki`                      | `hooks/use-highlighted-code`, `lib/highlighter` (for `code-block`) |
| `@fontsource-variable/inter` | `@konvotech/sutlac/fonts/inter.css`                                |

`sonner` is a required peer (not a dependency) so the app's `toast()` and the package's
`<Toaster />` share one copy of sonner's toast store.

## Use the components

```tsx
import { Button } from "@konvotech/sutlac/components/button";
import { Dialog, DialogContent, DialogTitle } from "@konvotech/sutlac/components/dialog";
import { cn } from "@konvotech/sutlac/utils";
import { useIsMobile } from "@konvotech/sutlac/hooks/use-mobile";
import { Search01 } from "@konvotech/sutlac-icons";
```

Every component is its own entry point (`@konvotech/sutlac/components/<name>`); there is no root
barrel, so apps only load what they import.

### Brand logos

Agent harness and model vendor logos, the way T3 Code shows them: the real mark, in its brand
colour when it has a distinctive one (Claude's spark is `#d97757`), otherwise in `text-foreground`
(black in light theme, white in dark theme).

```tsx
import { HarnessIcon, VendorIcon } from "@konvotech/sutlac/components/brand-icon";

<HarnessIcon harness="claude-code" />          // the Claude spark, in #d97757
<VendorIcon vendor="openai" size={16} />       // the OpenAI mark, in text-foreground
<VendorIcon vendor="google" colored={false} /> // Gemini, forced monochrome
<VendorIcon vendor="moonshotai" label="Moonshot AI" /> // unknown id: an "MA" monogram
```

- `harness`: `claude-code` (also as `claude`, golem's id for it), `opencode`, `arf`.
- `vendor`: `anthropic`, `openai`, `google` (Gemini), `openrouter`, `ollama`, `xai`, `deepseek`,
  `mistral`, `meta` (Llama), `qwen`; also OpenRouter's model id prefixes `x-ai`, `meta-llama`,
  `mistralai`, and `gemini`. Ids are case-insensitive.
- Unknown ids render `BrandMonogram`: the initials of `label` (or the id) in a rounded square,
  sized like the icon. `getHarnessIcon(id)` / `getVendorIcon(id)` return the logo component or
  `null`; `harnessIds` and `vendorIds` list the known ids.
- They take the icon props (`size`, `className`, `title`, SVG props, `ref`); a text colour class
  in `className` overrides `text-foreground`.

The logos themselves are in `@konvotech/sutlac-icons/brands` (`ClaudeCodeIcon`, `OpenAIIcon`, …),
a set separate from the Stratis icons; see [its README](packages/icons/README.md#brand-icons).

## CSS setup (Tailwind CSS v4)

In the app's main stylesheet, import the package's styles **instead of** `@import "tailwindcss"`:

```css
@import "@konvotech/sutlac/fonts/inter.css"; /* optional, needs @fontsource-variable/inter */
@import "@konvotech/sutlac/styles.css";
@import "@konvotech/sutlac/scrollbars.css"; /* optional, thin themed scrollbars everywhere */

/* Only if Tailwind's automatic detection misses some of the app's own files: */
@source "../some/other/dir";
```

The CSS entry points:

| Entry                               | Contents                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@konvotech/sutlac/styles.css`      | `tailwindcss`, `tw-animate-css`, `shadcn.css`, `theme.css`, an `@source` for the built components, and the few rules the components need (`.t-icon-swap` for the sidebar trigger, `DialogContent instant`, reduced-motion overrides, `sr-only` pinned to its start corner).                                                                                 |
| `@konvotech/sutlac/theme.css`       | Only the tokens: `:root` and `.dark` variables, the `@theme inline` mapping, `@custom-variant dark`, and the base layer (border, outline, body colours, font). Import it after your own `@import "tailwindcss"` if you assemble Tailwind yourself; then also add an `@source` pointing at `node_modules/@konvotech/sutlac/dist`, relative to your CSS file. |
| `@konvotech/sutlac/shadcn.css`      | The custom variants (`data-open:`, `data-checked:`, …), utilities and keyframes the shadcn components use: a vendored copy of `shadcn/tailwind.css`, so apps don't install the `shadcn` CLI. Already in `styles.css`; import it after `tailwindcss` if you assemble Tailwind yourself.                                                                      |
| `@konvotech/sutlac/fonts/inter.css` | Latin and latin-ext Inter Variable faces from `@fontsource-variable/inter`. `--font-sans` is `"Inter Variable", sans-serif`, as in baklava, so without this file (and for scripts outside these subsets) text uses the browser's default sans-serif font.                                                                                                   |
| `@konvotech/sutlac/scrollbars.css`  | Opt-in global scrollbar styling that uses the `--scrollbar-*` tokens.                                                                                                                                                                                                                                                                                       |

**Why the `@source` matters.** Tailwind v4's automatic source detection skips `node_modules` and
git-ignored files, so on its own it never sees the class names inside the package. `styles.css`
registers `@source "../dist/**/*.js"` relative to itself, which works from `node_modules` and from
a workspace symlink. Every component's classes are generated whether or not the app imports it
(a whole stylesheet with all of them is about 20 kB gzipped). `@tailwindcss/vite` also scans the modules the app
imports, but don't rely on that alone: lazily loaded components, dev mode and non-Vite builds
need the `@source`. Both behaviours are tested; see [Verification](#verification).

**Dark mode** follows a `dark` class on an ancestor, usually `<html>`: `@custom-variant dark
(&:is(.dark *))`. Toggle it with whatever theme state the app keeps (next-themes with
`attribute="class"` works).

## Override tokens

All tokens are plain CSS variables on `:root` and `.dark`, outside any cascade layer. Redefine any
of them **after** the import. Set both themes when the value should differ:

```css
@import "@konvotech/sutlac/styles.css";

:root {
  --primary: oklch(0.55 0.2 260);
  --primary-foreground: oklch(0.98 0 0);
  --radius: 0.5rem;
}
.dark {
  --primary: oklch(0.7 0.15 260);
}
```

Tokens: `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`,
`primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`,
`accent`, `accent-foreground`, `destructive`, `warning`, `warning-foreground`, `success`,
`success-foreground`, `info`, `info-foreground`, `merged`, `merged-foreground`, `warm`,
`warm-foreground`, `toggle-active` (the
pressed Toggle, translucent so it shows on any surface), `border`, `input`, `ring`, `chart-1` … `chart-5`,
`radius` (the `rounded-sm` … `rounded-4xl` scale derives from it), `sidebar`, `sidebar-foreground`,
`sidebar-primary`, `sidebar-primary-foreground`, `sidebar-accent`, `sidebar-accent-foreground`,
`sidebar-border`, `sidebar-ring`, `scrollbar-*` and `icon-swap-*`.

The defaults are baklava's warm neutrals with Inter. `--font-sans` is a Tailwind theme value, not
a runtime variable; to change the font, override it in an `@theme` block after the import:
`@theme { --font-sans: "Geist", sans-serif; }`.

To add an app-only token (baklava's `--mention`, for example), declare the variable and map it in
the app's own CSS: `@theme inline { --color-mention: var(--mention); }`.

## Component API changes from baklava

The components are baklava's, with only these changes:

- **`sonner` (`Toaster`)** no longer reads `next-themes`. It takes the standard sonner `theme`
  prop (`"light" | "dark" | "system"`), defaulting to `"system"`, so it works in any React app.
  With next-themes: `const { theme } = useTheme(); <Toaster theme={theme as ToasterProps["theme"]} />`.
  `ToasterProps` is re-exported (sonner's props plus `safeArea`).

  Its `offset` and `mobileOffset` are measured from the safe area: each side becomes
  `calc(env(safe-area-inset-<side>, 0px) + <offset>)`, with sonner's defaults (24px, 16px below
  600px wide) for sides the app doesn't set. When the page draws under the notch, status bar or
  home indicator (an installed PWA, `viewport-fit=cover`), toasts stay clear of them; elsewhere
  the insets are 0 and nothing changes. `offset={{ top: 16 }}` means 16px below the safe area.
  `safeArea={false}` passes the offsets to sonner unchanged.

- **`model-picker`** no longer imports `@arf/api-contracts`. It exports its own types with the same
  shape: `ReasoningLevel`, `ModelReasoningCapability`, `ModelPickerCapability`
  (`{ modelId, reasoning }`, replacing `ModelCapability`), `ModelPickerSelection` (replacing
  `ModelSelection`) and `ModelPickerProps`. Props and behaviour are unchanged. The ARF contract
  types are structurally compatible, so baklava can pass them as they are.
- **`profile-avatar`**: `PROFILE_NAME_FALLBACK` is `"User"` instead of `"ARF user"`. Since 0.6.0,
  `fallbackName="ARF user"` (or the `profileName` string of a `StringsProvider`) restores it.
- **Scrollable popups** (`DropdownMenuContent`, `DropdownMenuSubContent`, `ContextMenuContent`,
  `MenubarContent`, `SelectContent` and its listbox, `CommandList`, the `ModelPicker` list, and
  `ComboboxList` as upstream) have `overscroll-contain` on the element that scrolls, so scrolling
  past the end of a list doesn't scroll the page behind it (iOS scroll chaining).
- Imports between components are relative (`./button.js`); the published layout is flat
  (`components/button`, not `components/ui/button`).

## Additions to the components

Generic features added for the apps (golem web first); every one is optional and the earlier APIs
keep working.

### 0.7.0

The gaps found while migrating baklava and lahmacun (their `docs/sutlac-migration.md`). The APIs
are additive and the defaults look and behave as before; the changes an app may notice are
listed last.

- **`Table` without its frame** (lahmacun's G7). `frame={false}` drops the bordered card around
  the table (`my-4 rounded-lg border bg-card shadow-xs`) for a table that already sits in a
  `Card` or a bordered box; the container still scrolls sideways. `containerClassName` styles
  that container and is merged after the frame's classes (`my-0`, `max-h-96`, …).
  `<TableHeader variant="caps">` gives the header row small uppercase labels (11px, semibold,
  wider tracking, muted), the admin-console look. Its classes sit behind a
  `group-data-[variant=caps]` selector, so a `TableHead` `className` that sets the same
  properties (size, weight, colour, case) needs `!` to win; widths and alignment are unaffected.

  ```tsx
  <Card>
    <CardContent>
      <Table frame={false}>
        <TableHeader variant="caps">…</TableHeader>
        <TableBody>…</TableBody>
      </Table>
    </CardContent>
  </Card>
  ```

- **Overscroll contained where the list scrolls** (baklava P5). A `Select` aligned with its
  trigger (the default) scrolls its listbox, not the popup, so the popup's `overscroll-contain`
  never applied; the listbox (`data-slot="select-list"`) has it now, and the popup keeps it for
  the unaligned case. The `ModelPicker` popover's list has it too. Menus, `ComboboxList` and
  `CommandList` already had it on the element that scrolls. Nothing to change in the apps.

- **ModelPicker level names in the strings.** `ModelPickerLabels` has `levels`, the names of
  the reasoning levels (`off`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`) in the
  trigger, the popover's submenus and the drawer. They come from `StringsProvider`'s
  `modelPicker.levels` like the picker's other strings, and the `labels` prop still wins; both
  merge level by level, so naming a few is fine (nested providers merge them too).
  `defaultReasoningLevelLabels` exports the English names ("Low", "Extra high", …).

  ```tsx
  <StringsProvider strings={{ modelPicker: { levels: { low: "Niedrig", high: "Hoch" } } }}>
    <ModelPicker labels={{ levels: { high: "Stark" } }} … /> {/* Niedrig, Medium, Stark */}
  </StringsProvider>
  ```

- **A backdrop for nested dialogs.** Base UI draws no backdrop for a dialog opened inside
  another dialog or sheet, so the parent stays bright behind it. `backdrop="always"` on
  `DialogContent`, `AlertDialogContent` and `SheetContent`, and on `ConfirmDialog` and
  `PromptDialog`, draws one (Base UI's `forceRender`) that dims the parent too. The default,
  `"auto"`, keeps today's behaviour. `DialogBackdropMode` (`components/dialog`) is the type.

  ```tsx
  <SheetContent>
    …
    <ConfirmDialog backdrop="always" title="Revoke this key?" onConfirm={revoke} trigger={…} />
  </SheetContent>
  ```

- **Tooltip taps open reliably.** With `openOnTap`, a tap opened the tooltip in a timer that was
  meant to run after the click that follows the tap, but Chromium sends that click as a separate
  task that often comes later; once React had shown the tooltip, the click closed it again
  (Base UI closes a tooltip on a click on its trigger), so under touch emulation it stayed open
  only about half the time. The tap now opens it at once and the trigger-press close of that
  same tap's click is ignored (until the click has been handled, or for one second if no click
  comes, as on a `disabled` button). Checked with Playwright (`hasTouch`, `isMobile`, 390px and
  1280px, headless shell and full Chromium): 30 of 30 taps open and stay open, also with the
  click held back 100ms, where 0.6.0 closed every one.

  `"auto"` also leaves the tap alone when the trigger sits inside a link, a button or an element
  with an interactive role (`menuitem`, `option`, `tab`, …) that is not `aria-disabled`: that
  tap acts. A trigger inside an element that only has an `onClick` (a clickable table row or
  card without a role) can't be detected; pass `openOnTap={false}` there, or the tap opens the
  tooltip and runs the row's handler too (hover and focus still show it).

  ```tsx
  <TableRow className="cursor-pointer" onClick={() => open(run.id)}>
    <TableCell>
      {run.name}
      <Tooltip openOnTap={false}>
        <TooltipTrigger render={<span tabIndex={0} />}>
          <InformationCircleContained aria-label="Details" />
        </TooltipTrigger>
        <TooltipContent>{run.description}</TooltipContent>
      </Tooltip>
    </TableCell>
  </TableRow>
  ```

Changes an app may notice when it upgrades: `TableHeader` renders `data-variant="default"` and
the `group/table-header` class, and an unframed table container has `data-frame="false"`; the
`Select` listbox has `data-slot="select-list"` and `overscroll-contain`; the `ModelPicker`
popover's list has `data-slot="model-picker-list"`; a tooltip tap opens it when the finger is
lifted rather than a task later, and with `openOnTap="auto"` a trigger inside a link, button or
interactive role no longer opens on a tap. Nothing else changes without the new props.

### 0.6.0

The gaps found while planning the baklava and lahmacun migrations (section 4 of their
`docs/sutlac-migration.md`). The APIs are additive; the changes an app may notice are listed last.

- **Default strings in one place.** `StringsProvider` (`@konvotech/sutlac/lib/strings`) replaces
  the English defaults of every component inside it; a prop on a component still wins, and nested
  providers merge. `useStrings()` reads them, `defaultStrings` lists them all (the `Strings`
  type documents which component uses each). Pass a stable object: a module constant, or
  `useMemo` for one that depends on the locale. `pageRange` and `pageOf` are functions, so in a
  React Server Components app render the provider from a client component.

  ```tsx
  const german: Partial<Strings> = {
    loading: "Wird geladen",
    close: "Schließen",
    cancel: "Abbrechen",
    confirm: "Löschen",
    retry: "Erneut versuchen",
    errorTitle: "Ansicht konnte nicht geladen werden",
    pageRange: (from, to, total) => `${from}–${to} von ${total}`,
    modelPicker: { title: "Modell", done: "Fertig" },
  };

  <StringsProvider strings={german}>
    <App />
  </StringsProvider>;
  ```

  Read by `Spinner` and `FullPageSpinner` ("Loading"), `QueryState`, `ErrorState`,
  `ConfirmDialog`, `DialogContent` and `DialogFooter` (new `closeLabel` props), `SheetContent`
  (new `closeLabel`) and `SheetCloseButton`, `SearchField`, `ComboboxInput` / `ComboboxClear`,
  `CopyValue`, `CodeBlockCopyButton`, `ResponsivePicker`, `TypingIndicator`, the link
  `Pagination`, `Carousel`, `BreadcrumbEllipsis`, `Sidebar`, `MessageScrollerButton`, the
  `Questionnaire` buttons, `CommandDialog`, `ModelPicker` (`modelPicker`, below its `labels`),
  and the new `PageLoading`, `RangePagination`, `PromptDialog`, `FileButton` and
  `ProfileAvatar` name.

- **`PageHeader`** from `components/page`: `Page`'s header on its own (an `h1` title,
  `description`, `actions`, `className`), for a page that keeps its own frame. It does not name
  the tab; call `useDocumentTitle(title)` for that.

  ```tsx
  <PageHeader title="Runs" description="Every run in this workspace." actions={<NewRunButton />} />
  ```

- **`PageLoading` and `PageSkeleton`** from `components/page`: a page while its data loads, the
  header's title and description bars over `rows` rows (`layout="list"`, default 5, 48px) or
  cards (`layout="cards"`); `header={false}` for the body alone, `actions` for a button-sized
  bar. `PageLoading` is a `role="status"` named by `label` (default "Loading");
  `PageSkeleton` is only the look.

  ```tsx
  if (query.isPending) return <PageLoading rows={3} />;
  <QueryState query={query} loading={<PageSkeleton header={false} layout="cards" rows={6} />}>
  ```

- **`RangePagination`** (`components/range-pagination`): count-based paging under a list, for an
  API that pages by offset: "1–20 of 143" on one side, previous and next around "1 / 8" on the
  other, in a `nav` named "Pagination". `page` counts from 1 and is kept inside the list;
  `hideOnSinglePage`, `disabled` (while the next page loads), `bordered={false}` and `labels`
  (`previous`, `next`, `noResults`, `pageRange`, `pageOf`, `pagination`). `getPageRange(page,
pageSize, total)` returns `{ page, pages, from, to }`. The link-based `Pagination` stays for
  pages with their own URL.

  ```tsx
  <RangePagination page={page} pageSize={20} total={data.total} onPageChange={setPage} />
  ```

- **`PromptDialog`** (`components/prompt-dialog`): asks for one line of text, to create or rename
  something. A visible `label` (`hideLabel` keeps it for screen readers), `initialValue` (put
  back each time it opens), `placeholder`, `submitLabel` ("Save"), `cancelLabel`, `inputProps`,
  `required` (default: Save is disabled while the trimmed text is empty) and `trim`. `onSubmit`
  gets the text and may be async; like `ConfirmDialog`, a throw, a rejection or `false` keeps it
  open. Opens from `trigger` or with `open` / `onOpenChange`.

  ```tsx
  <PromptDialog
    trigger={<Button variant="outline">Rename</Button>}
    title="Rename the folder"
    label="Name"
    initialValue={folder.name}
    onSubmit={(name) => rename.mutateAsync({ id: folder.id, name })}
  />
  ```

- **`FileButton`** (`components/file-button`): a `Button` that opens the file picker. `onFiles`
  gets the chosen files (not called on cancel); `accept`, `multiple` (default `false`) and
  `capture` go to the hidden input, which is cleared so the same file can be chosen again. It
  takes every `Button` prop; the text defaults to "Upload" after an upload icon (`icon={null}`
  drops it).

  ```tsx
  <FileButton variant="outline" accept=".csv,.xlsx" onFiles={([file]) => upload(file)}>
    Add file
  </FileButton>
  ```

- **`ProfileAvatar`** `imageUrl` (the uploaded picture; the gradient when there is none or it
  fails to load), `className`, and `fallbackName` for someone without a name (default "User", or
  the `profileName` string). `profileSeed(name, fallback)` takes the fallback too.

  ```tsx
  <ProfileAvatar seed={user.id} label={user.name} size={32} imageUrl={user.avatarUrl} />
  <ProfileAvatar label={name} size={24} fallbackName="ARF user" />
  ```

- **`SearchField landmark={false}`**: not a `search` landmark of its own, inside a filter bar
  that has `role="search"`.

  ```tsx
  <div role="search" aria-label="Filter members" className="flex gap-2">
    <SearchField landmark={false} label="Search members" value={q} onValueChange={setQ} />
    <RoleSelect />
  </div>
  ```

- **Icons.** `Eye` in `@konvotech/sutlac-icons` (and in `iconNames`): lahmacun's open eye with
  its outline, which the Stratis `EyeOpen` export lost.

Changes an app may notice when it upgrades: the modules that now read the strings are marked
`"use client"` (`spinner`, `full-page-spinner`, `typing-indicator`, `error-state`, `page`,
`dialog`, `sheet`, `breadcrumb`, `pagination`, `carousel`, `code-block`, `sidebar`,
`profile-avatar`), which only matters in a React Server Components app, where they become
client components (most already used hooks); `ProfileAvatar`'s box has an explicit size and
`overflow-hidden`; `ComboboxClear` used directly is named by the `clear` string ("Clear", as
before).

### 0.5.1

The gaps golem web still worked around on 0.5.0. The APIs are additive; the changes an app may
notice are listed last.

- **MessageScroller never scrolls sideways.** `MessageScrollerViewport` is `overflow-x-hidden`
  and `MessageScrollerContent` is `min-w-0 overflow-x-clip`, so a row wider than the column (a
  hidden label past a truncated title, a long unbroken line) can't make the feed pan sideways on
  iOS. `clip` makes no scroll container, so `position: sticky` inside still works, and it clips at
  the content's padding box, so focus rings inside its padding stay visible.
- **`sr-only` stays in its corner.** `styles.css` extends Tailwind's `sr-only` (and its variants,
  such as `max-sm:sr-only`) with `inset-inline-start: 0; top: 0`. Without insets the 1px box sits
  where the text would have been: after a long title in a `truncate` line, far past the edge,
  where it widens the nearest scroll container if the positioned ancestor is outside the element
  that clips the line. `not-sr-only` is `position: static`, which ignores the insets. The rule is
  in `styles.css`, not `theme.css` (which holds only tokens); an app that assembles Tailwind
  itself can copy the four-line `@utility sr-only` block.
- **`Page` without its own header.** `header={false}` renders only the body, for an app whose
  shell already has the screen's header (and `h1`); a string `title` still names the tab.
  `header={<AppHeader />}` puts the app's header in place of the page's. `className` styles the
  frame. TypeScript rejects `description` and `actions` without the page's own header.

  ```tsx
  <Page header={false} title="Overview" className="p-4 md:p-6">
    <OverviewCharts />
  </Page>
  ```

- **Badge** `size="lg"` (24px, `px-2.5`, 14px icons) and `variant="merged"` (purple) and
  `variant="warm"` (orange) on the new `--merged` / `--merged-foreground` and `--warm` /
  `--warm-foreground` tokens, set for both themes (the text keeps 4.5:1 on its tint). The
  default size is unchanged.

  ```tsx
  <Badge size="lg" variant="merged"><GitMerge data-icon="inline-start" />Merged</Badge>
  <Badge size="lg" variant="warm" dot>Sandbox warm</Badge>
  ```

- **ModelPicker** `groupLocked` and `groupLockedReason`: the group in use can't change, so only
  its models are offered and the other groups are not listed. The reason is shown with the
  group's name in a tooltip on the trigger (which stays focusable and hoverable when it has
  nothing to choose), under the group's header (with a lock) in the list, in place of the group
  switcher in the drawer, and is the trigger's accessible description. With `triggerPrefix` this
  replaces a separate segment with its own tooltip.

  ```tsx
  <ModelPicker
    groups={harnessGroups}
    group={chat.harness}
    groupLocked
    groupLockedReason="A chat keeps the harness it started with. Start a new chat to use another one."
    triggerPrefix={<HarnessIcon harness={chat.harness} decorative />}
    value={chat.model}
    onSelectionChange={save}
  />
  ```

- **ResizablePanel** `openSize`: the size an `open`-controlled panel opens at when `open` turns
  `true`, instead of its size before it closed (pixels or a string such as `"50%"`, as for
  `defaultSize`). A function is called at that moment, so it can read a remembered width or pick
  one for what is shown; returning `undefined` falls back to the last size. Mounting open still
  uses `defaultSize`; dragging it open keeps the user's size.

  ```tsx
  <ResizablePanel
    open={panelOpen}
    onOpenChange={setPanelOpen}
    openSize={() => (runOpen ? "50%" : readLayout().width)}
    defaultSize="30%"
  />
  ```

Changes an app may notice when it upgrades: content wider than a `MessageScroller`'s column is
clipped instead of scrolling the feed sideways (wide code blocks and tables should scroll inside
themselves, as they should already); `sr-only` text is positioned at its containing block's start
corner; `StatusGlyph status="warm"` is orange (`--warm`) instead of amber (`--warning`); the
default `Badge` size moved its height, padding and icon classes into a `size` variant, with the
same result.

### 0.5.0

Found while rebuilding golem web on 0.4.0: what the app had to work around is now in the
components. New components:

```tsx
// Labelled facts as a <dl>: rows (default) or layout="stacked"; variant="card" for a card with rules.
<DescriptionList variant="card">
  <DescriptionItem>
    <DescriptionTerm>Branch</DescriptionTerm>
    <DescriptionDetails>
      {/* A value that copies itself on click, with a toast and a check mark. */}
      <CopyValue value={branch} label="Copy branch name" copiedMessage="Branch name copied" />
    </DescriptionDetails>
  </DescriptionItem>
</DescriptionList>

// A search landmark: icon, text, a clear button while there is text. Enter calls onSubmit.
<SearchField value={query} onValueChange={setQuery} onSubmit={search} placeholder="Search runs…" />

// A Popover next to its trigger; a bottom Drawer with a Done button on phones.
<ResponsivePicker trigger={<Button variant="outline">Branch</Button>} title="Base branch"
  description="The branch the run starts from." doneLabel={false}>
  {options}
</ResponsivePicker>

<TypingIndicator label="The assistant is writing" />   {/* three soft dots, a status */}
<StatusGlyph status="running" />   {/* running, failed, done, cancelled, idle, unread, warm */}
```

- **Sidebar.** `SidebarProvider` reads its cookie itself (`cookieName`, default `sidebar_state`;
  `false` for none), takes `defaultOpen={{ minWidth: 1024 }}` (open from that width up, until the
  user chooses) and `keyboardShortcut` (`"b"` by default, another key, or `false`); the shortcut
  no longer fires while typing in a field. `SidebarTrigger` renders its `children` as the icon.
  On phones the drawer gets `className`/`style` and pads itself for the safe area, and rows are
  40px tall on touch screens. `SidebarMenuBadge` has `variant="dot"` and
  `collapsed="hidden" | "dot" | "visible"` for the icon rail.
- **Hooks.** `useMediaQuery(query, fallback?)` in `hooks/use-media-query`; `useIsMobile` is built
  on it, so it is right on the first client render and safe on the server.
  `isEditableTarget(target)` in `lib/dom`.
- **CommandDialog** passes `shouldFilter`, `loop`, `value`, `onValueChange` and `commandProps` to
  its `Command`, so a palette can filter on the server.
- **Combobox.** `clearOnEscape={false}` lets Escape close the dialog around a closed combobox
  instead of clearing its value; `ComboboxInput` has `loading` (a spinner), `clearLabel`, and
  Enter submits the form around it; `ComboboxClear` is exported.
- **Button.** A `Button` rendered as a link (`nativeButton={false}` with `render={<a />}` or a
  router link) keeps the link role. `size="inline"` has no box, for `variant="link"` in running
  text. An `aria-disabled` button looks disabled.
- **Tabs.** `orientation="vertical"` reaches Base UI, so the arrow keys follow it.
  `<TabsList scrollable>` scrolls sideways instead of wrapping or overflowing.
- **Drawer.** `<DrawerContent fitSnapPoint>` keeps the content above the fold at every snap point
  (the footer stays visible, the body scrolls); `DrawerBody` is the scrolling middle;
  `DrawerFooter` pads for the home indicator; `useDrawer()` is exported.
- **Brand icons and markers.** `HarnessIcon` / `VendorIcon` announce `label`; `decorative` hides
  one next to a visible name. `MarkerIcon label="Open issue"` is an image with that name, and
  decoration without it.
- **Tooltip** opens on a tap on touch screens where the trigger does nothing else (a disabled
  button, a plain icon or text): `openOnTap` is `"auto"` (default), `true` or `false`, on
  `Tooltip` or `TooltipProvider`. For a disabled button, use
  `<TooltipTrigger render={<Button disabled focusableWhenDisabled />}>`. (Since 0.7.0, `"auto"`
  also skips triggers inside a link, button or interactive role; see 0.7.0 for clickable rows.)
- **Chart palette.** `--chart-1` to `--chart-5` are five distinct hues (blue, orange, teal,
  violet, pink) chosen to stay apart for colour-blind readers and to have 3:1 contrast on the
  card, in both themes, instead of an amber ramp.
- **ToggleGroup** `type="single"`: one value, always one item pressed, typed by the items
  (`value: Size`, `onValueChange(size: Size)`). **Toggle** `variant="ghost" | "pill"`.
- **Item.** `ItemGroup` spacing is `--item-group-gap` (`className="[--item-group-gap:--spacing(1)]"`);
  `ItemTitle` / `ItemDescription` take `clamp={false}`; `ItemLink` makes the whole row its link
  target while `ItemActions` stay clickable.
- **Badge** `variant="success" | "warning" | "info"` on the new `--success` and `--info` tokens,
  and `dot` (`true` or `"pulse"`) for a status dot.
- **Alert.** `<AlertAction placement="below">` puts the action in the flow under the text;
  `AlertTitle render={<h3 />}`.
- **Empty** `size="sm"`; **ErrorState** `bordered={false}` and `size="sm"`.
- **Sheet.** `<SheetContent size="sm" | "md" | "lg" | "xl" | "full">`, and `SheetCloseButton` to
  place the close button yourself (with `showCloseButton={false}`).
- **Progress** `tone="success" | "warning" | "destructive" | "muted"`, `indicatorClassName`,
  `trackClassName`.
- **ConfirmDialog.** `onConfirm` that returns (or resolves to) `false` keeps the dialog open
  without throwing.
- **ModelPicker.** `triggerPrefix` (a mark before the model's icon), `openRequest` also opens a
  picker with one choice, and the trigger's accessible name always names the group.
- **ButtonGroup.** `<ButtonGroupSeparator variant="primary" />` between two filled buttons makes
  a split button; `<ButtonGroupText variant="ghost">` has no border or fill.
- **Bubble** `variant="pending"` (dashed), **Marker** `variant="card"`, **Trace** `size="sm"`.
- **MessageScroller.** `<MessageScrollerProvider defaultScrollPosition="start">` opens at the
  first item.
- **Resizable.** `<ResizablePanel open={open} onOpenChange={setOpen}>` is a collapsible panel a
  button controls (it reopens at its last size, or `defaultSize`; since 0.5.1 at `openSize`);
  `maximized` lays a panel over its group while the others keep their state.
- **QueryState** takes `loading` (a skeleton instead of the spinner) and `queries` (several
  queries, their data in order); `mergeQueries` does the same outside it.
- **CodeBlock.** `<CodeBlockContent language="ts" highlight={highlightCode}>` colours a string of
  code with any function that returns a node per line; `highlightCode` from `lib/highlighter` is
  one. sutlac imports no highlighter by itself.
- **Icons.** `GitHubIcon` in `@konvotech/sutlac-icons/brands`; `IssueOpen` and `IssueClosed`.

Changes an app may notice when it upgrades: the chart colours; the group in `ModelPicker`'s
accessible name; `Tabs` orientation styles are on the list and triggers themselves
(`data-vertical:` instead of `group-data-vertical/tabs:` in overrides); a brand icon with a
`label` is announced (pass `decorative` next to a visible name); `Sidebar`'s `className` now also
reaches the phone drawer; Escape in a closed `Combobox` also reaches a dialog around it.

### MessageScroller (0.4.0)

- **Follows at the end.** With `autoScroll`, a wheel, swipe or scroll key towards the end while
  the viewport is already at the end no longer stops following new content (trackpad momentum
  used to stop it); only scrolling away from the end does. `followAtEnd={false}` on the viewport
  restores the old behaviour. A spacer held by a `scrollAnchor` item and the iOS rubber band are
  left alone.
- `useMessageScroller()` also returns `atEnd` (true when nothing is below the viewport, including
  while it follows the end).
- Look props instead of class overrides:

```tsx
<MessageScrollerProvider autoScroll>
  <MessageScroller>
    <MessageScrollerViewport scrollbar="visible" fade={false}>
      <MessageScrollerContent gap="none">{items}</MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton appearance="label" /> {/* the "Jump to latest" pill */}
  </MessageScroller>
</MessageScrollerProvider>
```

`scrollbar`: `hidden` (default) or `visible`. `fade`: the bottom fade, default `true`. `gap`:
`none`, `sm`, `md` or `lg` (default, 2rem). `appearance`: `icon` (default) or `label`, with
`label` for the text ("Jump to latest" / "Jump to start" by default).

### ModelPicker (0.4.0)

```tsx
<ModelPicker
  groups={[
    {
      id: "claude",
      label: "Claude Code",
      icon: <HarnessIcon harness="claude" />,
      defaultValue: "opus",
      preferredValue: lastModelUsedWithClaude, // picked when the user switches to this group
      models: [
        { id: "opus", displayName: "Opus", icon: <VendorIcon vendor="anthropic" />, reasoning },
        { id: "haiku", displayName: "Haiku", reasoning: { mode: "none" } },
      ],
    },
    {
      id: "arf",
      label: "ARF",
      disabled: true,
      disabledReason: "Not set up. Ask an admin.",
      models: [],
    },
  ]}
  group={choice.harness}
  value={choice.model}
  reasoningLevel={choice.reasoning}
  labels={{ title: "Agent", group: "Harness" }}
  onSelectionChange={async ({ groupId, modelId, reasoningLevel }) =>
    save(groupId, modelId, reasoningLevel)
  }
/>
```

- `icon` per model, before its name in the list and in the trigger (the group's icon stands in
  for a model without one in the trigger). Where some models have an icon, the others keep an
  empty slot so the names line up.
- `groups` instead of `models`: a header (label and icon) per group in the menu, search across
  groups, and `groupId` in the selection. `group` names the applied group (default: the first
  that lists `value`). A `disabled` group shows its `disabledReason` and no models; a `disabled`
  model is listed greyed out with its `disabledReason` instead of its id. The trigger names the
  group when there are several (`showGroupInTrigger` overrides that).
- `reasoning` on a model replaces its `capabilities` entry, so `capabilities` is now optional (and
  the same id can have different levels in two groups).
- `layout`: `auto` (default) is a bottom `Drawer` on phones (`useIsMobile`) and the popover
  elsewhere; `drawer` and `popover` force one. The drawer has the groups as a `ToggleGroup`, the
  models as radio rows and the reasoning levels as a `ToggleGroup` below; each change is applied
  at once and the drawer stays open until Done. Switching group selects its `preferredValue`,
  else `defaultValue`, else its first model, keeping the reasoning level when the model offers it.
- `labels` overrides the strings (`title`, also the start of the trigger's accessible name, `description`, `group`, `model`, `reasoning`, `done`,
  `search`, `list`, `empty`, `default`, `fixed`, `placeholder`).

### Smaller additions (0.4.0)

- **ButtonGroup** `shape="pill"`: rounded-full outer ends, square inner corners
  (`<ButtonGroup shape="pill">…</ButtonGroup>`).
- **Alert** `variant="warning"`: amber in both themes, on the `--warning` and
  `--warning-foreground` tokens.
- **Toggle / ToggleGroup**: the pressed state uses `--toggle-active`, a translucent foreground, so
  it is as visible on popovers and drawers in the dark theme as on the page.
- **Sidebar** on phones is a `Drawer` from its side (`swipeDirection="left"`, or `"right"` for
  `side="right"`), so it can be swiped closed. The desktop sidebar is unchanged.
- **HarnessIcon** takes `claude` as an alias of `claude-code`.
- **useIsMobile** works where `window.matchMedia` is missing (jsdom): it reads the width once.

## Add a shadcn component

`packages/ui/components.json` is set up for the `base-vega` style, with aliases (`@/components`,
`@/lib/utils`, `@/hooks`) that `packages/ui/tsconfig.json` maps into `src/`.

```sh
cd packages/ui
npx shadcn add checkbox
npm run shadcn:fix-imports        # @/… and "cn" imports → relative ./x.js imports
```

Then:

1. Replace the icon imports the script lists (the registry uses Hugeicons) with
   `@konvotech/sutlac-icons`.
2. Add any new npm dependency to `packages/ui/package.json`: a peer (optional if only that
   component needs it, and add it to the table above) or a dependency, plus a pinned dev
   dependency so the tests and build have it. Install it in `apps/playground` too.
3. Add a demo in `apps/playground/src/demos/<name>.tsx` and register it in the list in
   `apps/playground/src/demos.tsx`, add a render test next to the component
   (`src/components/<name>.test.tsx`), add the name to the component list in
   `packages/ui/src/package.test.ts`, and run `npm run check`.

Keep the registry source as it is apart from the imports and icons, so later `npx shadcn add
<name> --overwrite` diffs stay small. Answer "no" when the CLI offers to overwrite an existing
component: ours come from baklava and are the source of truth.

Every `registry:ui` item of the base-vega style is included except `toast` (deprecated in favour of
`sonner`) and `form`, whose base-vega registry entry has no files.

`npm run shadcn:fix-imports -- --check` fails if any aliased import is left, and the package test
fails on non-relative self-imports.

`shadcn` is only a devDependency (for `npx shadcn add`); apps don't install it.
`packages/ui/css/shadcn.css` is a byte-for-byte copy of `shadcn/tailwind.css` from that version,
with a header naming it. After changing the `shadcn` devDependency (pin an exact version) and
running `npm install`, refresh the copy with `npm run shadcn:vendor-css -w @konvotech/sutlac`;
`npm test` fails while it differs from the installed version.

## Development

Requires Node.js 24 or later.

```sh
npm install
npm run build             # tsc -b: packages/icons, then packages/ui, into dist/
npm run typecheck         # packages and the playground
npm test                  # Vitest + jsdom + Testing Library
npm run dev               # build the packages, then run the playground
npm run build:playground  # build the playground and check that the package's classes are in its CSS
npm run smoke:consumer    # pack both packages, install them in a temporary app, build, check CSS
npm run smoke:consumer:git  # the same through git dist tags in a local bare repo, npm and pnpm 9
npm run fmt               # oxfmt (same settings as baklava)
npm run check             # every check a change must pass before merging (see Checks)
npm run check:quick       # format, typecheck and tests only, while iterating
```

The playground depends on the packages through their names (`@konvotech/sutlac/components/…`)
and their built `dist`, exactly like a product app, so rebuild the packages after changing them.

### Checks

There is no CI for pull requests or pushes to `main`: checks run locally, and a change is only
merged once `npm ci && npm run check` passes on it. The only GitHub Actions workflow is
`.github/workflows/release.yml`, which runs when a version tag is pushed (see [Release](#release)).

`npm run check` (`scripts/check.mjs`) runs these in order and stops at the first failure:

1. Formatting: `npm run fmt:check`.
2. The package versions, the ui → icons dependency and the playground's pins agree:
   `node scripts/set-version.mjs --check <ui version>`.
3. `npm run typecheck`.
4. `npm test`.
5. `npm run build`.
6. The playground build, and `scripts/check-playground-css.mjs`.
7. The published files: `npm pack --dry-run` of both packages, no aliased shadcn imports left
   (`npm run shadcn:fix-imports -w @konvotech/sutlac -- --check`), and no app-specific imports
   (`@arf/…`, `next-themes`) in the packages' `src`, `dist` or `css`.
8. `npm run smoke:consumer`.
9. `node scripts/publish-git-dist.mjs --dry-run --skip-build`, then `npm run smoke:consumer:git`
   (the git dist tags with npm and with pnpm 9).

It takes a few minutes, and the smoke tests need network access to install from the npm
registry.

### Verification

- `scripts/check-playground-css.mjs` checks that the playground CSS contains classes that only
  appear in package components (for example `active:not-aria-[haspopup]:translate-y-px` from
  `button.tsx`). Removing the `@source` from `styles.css` makes it fail.
- `scripts/smoke-consumer.mjs` installs the packed tarballs into a fresh git repository whose
  `.gitignore` excludes `node_modules`, builds it with Vite, and checks for classes from
  components the app never imports, plus that an app token override wins over the theme. It
  also checks that none of the unused optional peers and not the `shadcn` CLI got installed.
- `scripts/smoke-consumer.mjs --git [--pm npm|pnpm]` tests the git route: it publishes the dist
  tags to a temporary bare repository with `scripts/publish-git-dist.mjs --local`, installs
  `git+file:///…/sutlac.git#ui-v<version>` with npm or pnpm 9 (`npx pnpm@9`), reinstalls from
  the lockfile, builds and runs the same CSS checks. It points
  `https://github.com/Konvotech/sutlac.git` (and its SSH forms) at the bare repository with git's
  `url.<base>.insteadOf`, set through `GIT_CONFIG_*` environment variables, and checks that the
  lockfile resolved the icons through that GitHub URL to the `icons-v<version>` tag.
- `npm test` also checks that `css/shadcn.css` matches the installed `shadcn`
  (`packages/ui/scripts/vendor-shadcn-css.test.ts`), that the CSS imports nothing but its own
  files and required peers, and that `scripts/publish-git-dist.mjs` refuses to overwrite tags
  but only warns about them in a dry run (`scripts/publish-git-dist.test.ts`).

## Release

Both packages are versioned and released together, as git tags of this repository.

1. `npm run version:set -- 0.2.0` (sets both versions, the ui → icons dependency and the
   playground's pins on both packages), then `npm install` to refresh the lockfile.
   `node scripts/set-version.mjs --check v0.2.0` checks them all; the release workflow runs it.
2. Commit and merge to `main`, then tag the merge commit and push the tag:
   `git tag v0.2.0 && git push origin v0.2.0`.
3. `.github/workflows/release.yml` checks that the tag matches the package versions, typechecks,
   tests, builds, smoke-tests the git route, then runs `scripts/publish-git-dist.mjs`, which pushes
   `icons-v0.2.0` and `ui-v0.2.0`.
4. Consumers upgrade by changing the tag in their dependency (see [Install](#install)).

Each dist tag is an annotated tag (its message names the source commit) on an orphan commit whose
tree is exactly what `npm pack` would publish, with `package.json` rewritten for git installs:
no `scripts` (npm and pnpm would run `prepare` after cloning), `devDependencies` or
`publishConfig`, and in ui `"@konvotech/sutlac-icons":
"git+https://github.com/Konvotech/sutlac.git#icons-v0.2.0"`. The script pushes both tags in one
atomic push and refuses to overwrite an existing tag, so a broken release gets a new version.
Only the workflow pushes them; to look at the result locally, use
`node scripts/publish-git-dist.mjs --dry-run` or `--local /tmp/sutlac.git` (a bare repository,
created if missing). A dry run only warns when the tags already exist (`npm run check` runs one,
usually after the version has been released).

## CSS that stays in baklava

baklava's `packages/ui/src/styles.css` mixes tokens with app CSS. Only the tokens and the rules the
components use moved here. baklava should keep the following locally, imported after
`@konvotech/sutlac/styles.css`:

- `@import "katex/dist/katex.min.css"` and the `.katex-display` rule.
- Chat layout: `@theme static { --container-chat; --container-chat-wide }`, `@property
--chat-bleed` and `@utility chat-row`.
- App-only tokens and their `@theme inline` mappings: `--mention` (`--color-mention`),
  `--diff-addition` / `--diff-deletion` (`--color-diff-*`), the `--diffs-*` variables for
  `@pierre/diffs`, `--plugin-logo-1` … `--plugin-logo-8`, and the `--code-*` syntax colours.
- Motion tokens other than `--icon-swap-*`: `--resize-*`, `--pulse-*`, `--reveal-*`,
  `--stagger-*`, `--acc-*`.
- Feature motion classes: `.t-resize`, `.t-mode-switch*` (and `@keyframes t-mode-pop`),
  `.t-state-swap*`, `.t-list-item-exit`, `.t-settings-page(s)`, `.t-workspace-switch` /
  `.t-workspace-view`, `.t-chat-conversation`, `.t-context-progress`, `.t-composer-*`, `.t-skel*`
  (and `t-skel-pulse`), `.t-stagger*`, `.t-acc*`, `.t-project-name`, `.t-timeline-preview-*`
  (and their keyframes), `.t-enter`, `.t-enter-scale`, `.t-fade-in` and their reduced-motion
  overrides.
- Desktop window chrome: `.window-titlebar*`.
- Composer: `.imece-composer-placeholder*`, `.imece-mention`, `.imece-file-mention`,
  `.imece-skill-mention`.
- Syntax highlighting: all `.hljs*` rules.
- `desktop-workspace.css`.
- The `@source "./"` for baklava's own sources.

None of these tokens are in `theme.css`; a package test fails if `theme.css` defines a variable
that no sutlac component or CSS file uses.

The global scrollbar rules moved to the opt-in `@konvotech/sutlac/scrollbars.css`, and the Inter
`@font-face` rules to `@konvotech/sutlac/fonts/inter.css`; import both to keep baklava's current
look.

## Not included

From baklava's `packages/ui`: `arf-logo`, `plugin-logo`, everything in `src/features`,
`lib/i18n`, `lib/client-text`, `lib/content-policy-text`, `types.ts` and the root `index.ts`
barrel. They depend on ARF contracts or are product features, so they stay in baklava. (The ARF
mark itself is also `ArfIcon` in `@konvotech/sutlac-icons/brands`.)

## Licence

Copyright (c) 2026 Konvotech. All rights reserved. The repository is public, but the code is
proprietary: no permission to use, copy or modify it is granted without Konvotech's written
permission; see [`LICENSE`](LICENSE). `@konvotech/sutlac` is `UNLICENSED` and ships `LICENSE` and
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) (the shadcn components derive from shadcn/ui,
MIT).

The icons ([`packages/icons`](packages/icons), `@konvotech/sutlac-icons`) are not covered by that
licence: they are CC BY 4.0, see its `LICENSE` and `NOTICE`. The brand logos in
`@konvotech/sutlac-icons/brands` are under the licences of the projects they come from (t3code and
lobe-icons, MIT; Simple Icons, CC0), listed per icon in
[`packages/icons/brands/SOURCES.md`](packages/icons/brands/SOURCES.md), except the ARF logo, which
is Konvotech's (all rights reserved). The logos are their owners' trademarks.
