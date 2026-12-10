# sutlac

Konvotech's shared UI library. One copy of the shadcn components (style `base-vega`, built on
[Base UI](https://base-ui.com) and Tailwind CSS v4) and the icon set, installed as packages by
baklava, golem and lahmacun instead of each repository keeping its own drifting copy.

The components and icons come from baklava (`packages/ui/src/components/ui` and `packages/icons`),
which is the source of truth for v0.1.0.

| Package                                         | Contents                                                       |
| ----------------------------------------------- | -------------------------------------------------------------- |
| [`@konvotech/sutlac`](packages/ui)              | React components, `cn`, hooks, and the theme and Tailwind CSS. |
| [`@konvotech/sutlac-icons`](packages/icons)     | Typed React icon components (Stratis UI Icons, CC BY 4.0).     |
| [`playground`](apps/playground) (not published) | Vite app that renders every component from the built packages. |

## Install

The packages are installed straight from this repository as git dependencies, so any git
credentials that can read Konvotech/sutlac work (no registry or classic token). Every release has
two tags whose commits hold only the prebuilt package at the root (`package.json`, `dist`, CSS,
README): `ui-vX.Y.Z` for `@konvotech/sutlac` and `icons-vX.Y.Z` for `@konvotech/sutlac-icons`.
Nothing is built on install.

```sh
npm install "git+https://github.com/Konvotech/sutlac.git#ui-v0.1.0" \
  @base-ui/react react react-dom sonner tailwindcss tw-animate-css shadcn
```

The ui package depends on `git+https://github.com/Konvotech/sutlac.git#icons-v0.1.0`, so the icons
come with it. The `package.json` entry:

- **npm** saves the GitHub shorthand; writing the `git+https://…` form by hand works too. The
  lockfile records `git+ssh://git@github.com/Konvotech/sutlac.git#<commit>`, but npm still fetches
  over HTTPS first.

  ```json
  "dependencies": {
    "@konvotech/sutlac": "github:Konvotech/sutlac#ui-v0.1.0"
  }
  ```

- **pnpm 9**: write the entry by hand and run `pnpm install`. (`pnpm add` drops the `#ui-v0.1.0`
  for a private repository.)

  ```json
  "dependencies": {
    "@konvotech/sutlac": "git+https://github.com/Konvotech/sutlac.git#ui-v0.1.0"
  }
  ```

If the app imports `@konvotech/sutlac-icons` itself, also add
`"@konvotech/sutlac-icons": "git+https://github.com/Konvotech/sutlac.git#icons-v0.1.0"` with the
same version. pnpm requires this; with npm it only makes the dependency explicit.

**Upgrade** by changing the tag (`#ui-v0.1.0` → `#ui-v0.2.0`, and `#icons-v…` if you declared it)
and running `npm install` / `pnpm install`.

### Access to the private repository

npm and pnpm run `git` to fetch the tags, so whatever lets `git ls-remote
https://github.com/Konvotech/sutlac.git` succeed is enough. Lockfiles may record the SSH form of
the URL (npm always does; pnpm records whichever worked), so CI and Docker rewrite the SSH forms
too.

- **Locally**: `gh auth login && gh auth setup-git` (git then uses the GitHub CLI's credentials for
  HTTPS), or an SSH key on your GitHub account. Both work with npm and pnpm.

- **GitHub Actions**: the workflow's own `GITHUB_TOKEN` can only read its own repository, so use a
  token that can read Konvotech/sutlac: a GitHub App installation token or a fine-grained PAT with
  read-only Contents access to sutlac, stored as a secret. Point git at it before installing:

  ```yaml
  - uses: actions/checkout@v4
    with:
      persist-credentials: false # otherwise git sends the checkout's GITHUB_TOKEN instead
  - uses: actions/create-github-app-token@v2
    id: sutlac
    with:
      app-id: ${{ vars.SUTLAC_READER_APP_ID }}
      private-key: ${{ secrets.SUTLAC_READER_PRIVATE_KEY }}
      owner: Konvotech
      repositories: sutlac
  - name: Let git read Konvotech/sutlac
    env:
      TOKEN: ${{ steps.sutlac.outputs.token }} # or ${{ secrets.SUTLAC_READ_TOKEN }} for a PAT
    run: |
      git config --global url."https://x-access-token:${TOKEN}@github.com/".insteadOf "https://github.com/"
      git config --global --add url."https://x-access-token:${TOKEN}@github.com/".insteadOf "ssh://git@github.com/"
      git config --global --add url."https://x-access-token:${TOKEN}@github.com/".insteadOf "git@github.com:"
  - run: npm ci # or pnpm install --frozen-lockfile
  ```

- **Docker**: git must be in the build stage (`node:24` has it; on `node:24-slim` run
  `apt-get install -y git ca-certificates`, on Alpine `apk add git`). Pass the token as a BuildKit
  secret, and configure git, install and remove the config in one `RUN` so the token never lands
  in a layer:

  ```dockerfile
  # syntax=docker/dockerfile:1
  COPY package.json package-lock.json ./
  RUN --mount=type=secret,id=sutlac_token,env=TOKEN \
      git config --global url."https://x-access-token:${TOKEN}@github.com/".insteadOf "https://github.com/" \
   && git config --global --add url."https://x-access-token:${TOKEN}@github.com/".insteadOf "ssh://git@github.com/" \
   && git config --global --add url."https://x-access-token:${TOKEN}@github.com/".insteadOf "git@github.com:" \
   && npm ci \
   && rm ~/.gitconfig
  ```

  Build with `docker build --secret id=sutlac_token,env=TOKEN .`, with `TOKEN` set to the same
  kind of token as in Actions.

### Peers

Optional peers, only needed for the components that use them:

| Peer                         | Needed by                                                              |
| ---------------------------- | ---------------------------------------------------------------------- |
| `cmdk`                       | `command`, `model-picker`                                              |
| `recharts`                   | `chart`                                                                |
| `@outpacelabs/avatars`       | `profile-avatar`                                                       |
| `@shadcn/react`              | `message-scroller`, `questionnaire` (0.3 or later)                     |
| `react-day-picker`           | `calendar`                                                             |
| `embla-carousel-react`       | `carousel`                                                             |
| `input-otp`                  | `input-otp`                                                            |
| `react-resizable-panels`     | `resizable`                                                            |
| `shiki`                      | `code-block` (through `hooks/use-highlighted-code`, `lib/highlighter`) |
| `@fontsource-variable/inter` | `@konvotech/sutlac/fonts/inter.css`                                    |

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
| `@konvotech/sutlac/styles.css`      | `tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`, `theme.css`, an `@source` for the built components, and the few rules the components need (`.t-icon-swap` for the sidebar trigger, `DialogContent instant`, reduced-motion overrides).                                                                                                              |
| `@konvotech/sutlac/theme.css`       | Only the tokens: `:root` and `.dark` variables, the `@theme inline` mapping, `@custom-variant dark`, and the base layer (border, outline, body colours, font). Import it after your own `@import "tailwindcss"` if you assemble Tailwind yourself; then also add an `@source` pointing at `node_modules/@konvotech/sutlac/dist`, relative to your CSS file. |
| `@konvotech/sutlac/fonts/inter.css` | Latin and latin-ext Inter Variable faces from `@fontsource-variable/inter`. Without it, `--font-sans` falls back to an installed Inter, then the system UI font.                                                                                                                                                                                            |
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
`accent`, `accent-foreground`, `destructive`, `border`, `input`, `ring`, `chart-1` … `chart-5`,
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
  `ToasterProps` is re-exported.
- **`model-picker`** no longer imports `@arf/api-contracts`. It exports its own types with the same
  shape: `ReasoningLevel`, `ModelReasoningCapability`, `ModelPickerCapability`
  (`{ modelId, reasoning }`, replacing `ModelCapability`), `ModelPickerSelection` (replacing
  `ModelSelection`) and `ModelPickerProps`. Props and behaviour are unchanged. The ARF contract
  types are structurally compatible, so baklava can pass them as they are.
- **`profile-avatar`**: `PROFILE_NAME_FALLBACK` is `"User"` instead of `"ARF user"`.
- Imports between components are relative (`./button.js`); the published layout is flat
  (`components/button`, not `components/ui/button`).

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
   `packages/ui/src/package.test.ts`, and run `npm run check && npm run build:playground`.

Keep the registry source as it is apart from the imports and icons, so later `npx shadcn add
<name> --overwrite` diffs stay small. Answer "no" when the CLI offers to overwrite an existing
component: ours come from baklava and are the source of truth.

Every `registry:ui` item of the base-vega style is included except `toast` (deprecated in favour of
`sonner`) and `form`, whose base-vega registry entry has no files.

`npm run shadcn:fix-imports -- --check` fails if any aliased import is left, and the package test
fails on non-relative self-imports.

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
```

The playground depends on the packages through their names (`@konvotech/sutlac/components/…`)
and their built `dist`, exactly like a product app, so rebuild the packages after changing them.

### Verification

- `scripts/check-playground-css.mjs` checks that the playground CSS contains classes that only
  appear in package components (for example `active:not-aria-[haspopup]:translate-y-px` from
  `button.tsx`). Removing the `@source` from `styles.css` makes it fail.
- `scripts/smoke-consumer.mjs` installs the packed tarballs into a fresh git repository whose
  `.gitignore` excludes `node_modules`, builds it with Vite, and checks for classes from
  components the app never imports, plus that an app token override wins over the theme.
- `scripts/smoke-consumer.mjs --git [--pm npm|pnpm]` tests the git route: it publishes the dist
  tags to a temporary bare repository with `scripts/publish-git-dist.mjs --local`, installs
  `git+file:///…/sutlac.git#ui-v<version>` with npm or pnpm 9 (`npx pnpm@9`), reinstalls from
  the lockfile, builds and runs the same CSS checks. It points
  `https://github.com/Konvotech/sutlac.git` (and its SSH forms) at the bare repository with git's
  `url.<base>.insteadOf`, set through `GIT_CONFIG_*` environment variables, and checks that the
  lockfile resolved the icons through that GitHub URL to the `icons-v<version>` tag.

## Release

Both packages are versioned and released together, as git tags of this repository.

1. `npm run version:set -- 0.2.0` (sets both versions and the ui → icons dependency), then
   `npm install` to refresh the lockfile.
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
created if missing).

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

The global scrollbar rules moved to the opt-in `@konvotech/sutlac/scrollbars.css`, and the Inter
`@font-face` rules to `@konvotech/sutlac/fonts/inter.css`; import both to keep baklava's current
look.

## Not included

From baklava's `packages/ui`: `arf-logo`, `plugin-logo`, everything in `src/features`,
`lib/i18n`, `lib/client-text`, `lib/content-policy-text`, `types.ts` and the root `index.ts`
barrel. They depend on ARF contracts or are product features, so they stay in baklava.
