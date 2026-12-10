# @konvotech/sutlac-icons

Part of [sutlac](https://github.com/Konvotech/sutlac), the Konvotech shared UI library. Installed
from the `icons-v<version>` git tag of that repository (`@konvotech/sutlac` brings it in from
the matching tag); see the repository README for access setup.

```sh
npm install "git+https://github.com/Konvotech/sutlac.git#icons-v0.1.0"
```

Typed React components generated from the
[Stratis UI Icons](https://www.figma.com/design/WunbdyQX3cZnOzffUBpU5E/Stratis-UI-Icons---1000--Free-Figma-icons--Community-?node-id=0-1)
Figma file.

```tsx
import { ArrowUp, Folder, Search01 } from "@konvotech/sutlac-icons";

export function Example() {
  return <Search01 size={20} aria-label="Search" />;
}
```

Every component forwards its ref and standard SVG props. The defaults are `size={24}`,
`color="currentColor"`, and `strokeWidth={2}`. `absoluteStrokeWidth` preserves the visual stroke
weight when a numeric size is used. Explicit `width` and `height` props override `size`.

For discovery, import `iconNames` or `iconMetadata` from `@konvotech/sutlac-icons/metadata`. Individual icons
also have deep imports such as `@konvotech/sutlac-icons/icons/arrow-up`.

## Updating from Figma

Create a Figma personal access token with `file_content:read`, then run:

```powershell
$env:FIGMA_ACCESS_TOKEN = "..."
npm run generate -w @konvotech/sutlac-icons
```

The generator batches exports, honors Figma rate limits, and caches SVG downloads beneath the
operating system temporary directory. Generated source is committed; applications never need the
token. Never commit the token.

## License

The icon artwork is licensed under CC BY 4.0. See `LICENSE` and `NOTICE` for attribution and
transformation details.
