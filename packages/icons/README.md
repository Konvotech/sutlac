# @konvotech/sutlac-icons

Part of [sutlac](https://github.com/Konvotech/sutlac), the Konvotech shared UI library. Installed
from the `icons-v<version>` git tag of that repository (`@konvotech/sutlac` brings it in from
the matching tag); see the repository README.

```sh
npm install "git+https://github.com/Konvotech/sutlac.git#icons-v0.5.1"
```

Typed React components generated from the
[Stratis UI Icons](https://www.figma.com/community/file/1177180791780461401) Figma community file,
plus a few icons drawn in the same style for sutlac (see [Extra icons](#extra-icons)).

```tsx
import { ArrowUp, Folder, Search01 } from "@konvotech/sutlac-icons";

export function Example() {
  return <Search01 size={20} aria-label="Search" />;
}
```

Every component forwards its ref and standard SVG props. The defaults are `size={24}`,
`color="currentColor"`, and `strokeWidth={2}`. `absoluteStrokeWidth` preserves the visual stroke
weight when a numeric size is used. Explicit `width` and `height` props override `size`.

For discovery, import `iconNames`, `iconMetadata` or `iconAliases` from
`@konvotech/sutlac-icons/metadata`. Individual icons also have deep imports such as
`@konvotech/sutlac-icons/icons/arrow-up`.

## Extra icons

Icons that the Stratis set lacks live in [`extra-icons/`](extra-icons) as SVG files; the generators
add them to the package and mark them `origin: "extra"` in `iconMetadata` (`"stratis"` for the
rest). `extra-icons/aliases.json` adds other export names for existing icons:

- **Extra icons:** `ArrowDown`, `BarChart`, `Eye`, `GitMerge`, `GitPullRequest`, `IssueOpen`, `Zap`.
- **Aliases:** `DotsHorizontal` (`DotHorizontal`), `FilterLines` (`Filter`), `ListBullet`
  (`List`), `PanelLeft` (`LayoutLeft`), `RefreshCw` (`ArrowRotateRight01`), `SearchMd`
  (`Search01`), `IssueClosed` (`CheckContained`). An alias is the same component as its icon, so
  its `displayName` is the icon's.

After changing `extra-icons/`, run `npm run generate:extras -w @konvotech/sutlac-icons`, which
rebuilds the generated files from the committed Stratis icons without Figma.

## Brand icons

Logos for agent harnesses, model vendors and services, published separately from the Stratis set (they are
not in the package root or `iconMetadata`):

```tsx
import { ClaudeCodeIcon, OpenAIIcon, brandIcons } from "@konvotech/sutlac-icons/brands";
import { GeminiIcon } from "@konvotech/sutlac-icons/brands/gemini";

<ClaudeCodeIcon size={20} />  // the Claude spark in #d97757
<OpenAIIcon className="text-foreground" />  // currentColor
<GeminiIcon mono />  // the single-colour mark, in currentColor
```

- **Harnesses:** `ClaudeCodeIcon` (the Claude spark), `OpencodeIcon`, `ArfIcon`.
- **Model vendors:** `AnthropicIcon`, `OpenAIIcon`, `GeminiIcon`, `OpenRouterIcon`, `OllamaIcon`,
  `XaiIcon`, `DeepSeekIcon`, `MistralIcon`, `MetaIcon` (Llama), `QwenIcon`.
- **Services:** `GitHubIcon` (the Invertocat mark).

Each is a component with the same props as the other icons (`size`, `className`, `title`, SVG
props, a forwarded ref) plus `mono`, and static properties: `id` (the deep import path, e.g.
`deepseek`), `label` (`"DeepSeek"`), `brandColor` and `source` (`{ project, url, license }`).

- **Colour marks** (`brandColor` is a string: Claude Code, Gemini, DeepSeek, Mistral, Meta, Qwen)
  keep their brand fills. For multi-colour marks `brandColor` is the mark's main colour.
- **Monochrome marks** (`brandColor: null`: opencode, ARF, Anthropic, OpenAI, OpenRouter, Ollama,
  xAI, GitHub) use `currentColor`, so they are black or white with the text colour.
- `mono` draws any mark in `currentColor` (the brand's single-colour version where it has one).
- Gradient ids are unique per rendered icon, so several colour Gemini or Meta icons on a page don't
  clash.

`harnessBrandIcons`, `vendorBrandIcons`, `serviceBrandIcons` and `brandIcons` list them; `createBrandIcon` makes more
from the same kind of definition. In `@konvotech/sutlac`, `HarnessIcon` and `VendorIcon` pick the
logo by id, apply the colour rule and fall back to a monogram.

Every logo is copied from an openly licensed source (t3code and lobe-icons, MIT; Simple Icons,
CC0) or is Konvotech's own (ARF); none is drawn for sutlac. [`brands/SOURCES.md`](brands/SOURCES.md)
lists the source and licence of each, and `NOTICE` has the attributions. The logos are not under
this package's CC BY 4.0 licence, and they are trademarks of their owners.

## Updating from Figma

Duplicate the Stratis UI Icons community file into your Figma account, create a personal access
token with `file_content:read`, and run the generator with the token and the key of your copy (the
part after `/design/` in its URL):

```sh
FIGMA_ACCESS_TOKEN=... FIGMA_FILE_KEY=... npm run generate -w @konvotech/sutlac-icons
```

`FIGMA_PAGE_ID` selects the page with the icons (default `0:1`). The extra icons are kept.

The generator batches exports, honors Figma rate limits, and caches SVG downloads beneath the
operating system temporary directory. Generated source is committed; applications never need the
token. Never commit the token.

## License

The icon artwork is licensed under CC BY 4.0, except the brand logos (see
[Brand icons](#brand-icons)). See `LICENSE` and `NOTICE` for attribution and transformation
details.
