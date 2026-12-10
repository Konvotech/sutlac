# @konvotech/sutlac

Konvotech's shared React components: shadcn (style `base-vega`) on
[Base UI](https://base-ui.com) and Tailwind CSS v4, with the design tokens they use. Full
documentation (registry setup, optional peers, adding components, releases) is in the
[repository README](https://github.com/Konvotech/sutlac#readme).

## Install

```ini
# .npmrc
@konvotech:registry=https://npm.pkg.github.com
```

```sh
npm install @konvotech/sutlac @konvotech/sutlac-icons \
  @base-ui/react react react-dom sonner tailwindcss tw-animate-css shadcn
```

Optional peers: `cmdk` (command, model-picker), `recharts` (chart), `@outpacelabs/avatars`
(profile-avatar), `@shadcn/react` (message-scroller), `@fontsource-variable/inter` (fonts/inter.css).

## CSS

Replace `@import "tailwindcss"` in the app stylesheet with:

```css
@import "@konvotech/sutlac/fonts/inter.css"; /* optional */
@import "@konvotech/sutlac/styles.css";
@import "@konvotech/sutlac/scrollbars.css"; /* optional */
```

`styles.css` imports Tailwind, `tw-animate-css`, `shadcn/tailwind.css` and `theme.css`, and adds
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

alert, alert-dialog, attachment, badge, bubble, button, card, chart, collapsible, command,
context-menu, dialog, dropdown-menu, empty, field, input, input-group, label, marker, message,
message-scroller, model-picker, popover, profile-avatar, progress, scroll-area, select, separator,
sheet, sidebar, skeleton, sonner, spinner, switch, table, tabs, textarea, toggle, toggle-group,
tooltip.

`<Toaster />` takes the sonner `theme` prop (`"system"` by default) instead of reading
next-themes.
