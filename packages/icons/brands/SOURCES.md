# Brand icon sources

The brand logos exported from `@konvotech/sutlac-icons/brands` (`src/brands/`) are a separate set
from the Stratis UI Icons: they are not in the package root, `iconNames` or `iconMetadata`, and
they are not covered by the package's CC BY 4.0 licence. Each one is copied from an openly
licensed source, unchanged apart from the conversion to a sutlac icon module; none is drawn by
hand. Each component also carries its source as `Icon.source` (`project`, `url`, `license`).

| Export           | `id`          | Brand colour | Source                                                                                                                                                                   | Licence              |
| ---------------- | ------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `ClaudeCodeIcon` | `claude-code` | `#d97757`    | [t3code `Icons.tsx`, `ClaudeAI`](https://github.com/pingdotgg/t3code/blob/20691fd7b652a8b6ead461a6ebfdd6cf9a32b8ca/apps/web/src/components/Icons.tsx) (the Claude spark) | MIT                  |
| `OpencodeIcon`   | `opencode`    | none         | [simple-icons 16.40.0 `opencode.svg`](https://github.com/simple-icons/simple-icons/blob/16.40.0/icons/opencode.svg)                                                      | CC0-1.0              |
| `ArfIcon`        | `arf`         | none         | [Konvotech/baklava `arf-logo.tsx`](https://github.com/Konvotech/baklava/blob/bb783fd2cae15cef23f6ff2ae48533302853ae5b/packages/ui/src/components/ui/arf-logo.tsx)        | Konvotech's own mark |
| `AnthropicIcon`  | `anthropic`   | none         | [simple-icons 16.40.0 `anthropic.svg`](https://github.com/simple-icons/simple-icons/blob/16.40.0/icons/anthropic.svg)                                                    | CC0-1.0              |
| `OpenAIIcon`     | `openai`      | none         | [t3code `Icons.tsx`, `OpenAI`](https://github.com/pingdotgg/t3code/blob/20691fd7b652a8b6ead461a6ebfdd6cf9a32b8ca/apps/web/src/components/Icons.tsx)                      | MIT                  |
| `GeminiIcon`     | `gemini`      | `#3186FF`    | [lobe-icons `Gemini` `Color`](https://github.com/lobehub/lobe-icons/blob/7b99c6da401e58a966f9f6f3373b000be01b14ba/src/Gemini/components/Color.tsx) and `Mono`            | MIT                  |
| `OpenRouterIcon` | `openrouter`  | none         | [simple-icons 16.40.0 `openrouter.svg`](https://github.com/simple-icons/simple-icons/blob/16.40.0/icons/openrouter.svg)                                                  | CC0-1.0              |
| `OllamaIcon`     | `ollama`      | none         | [simple-icons 16.40.0 `ollama.svg`](https://github.com/simple-icons/simple-icons/blob/16.40.0/icons/ollama.svg)                                                          | CC0-1.0              |
| `XaiIcon`        | `xai`         | none         | [lobe-icons `XAI` `Mono`](https://github.com/lobehub/lobe-icons/blob/7b99c6da401e58a966f9f6f3373b000be01b14ba/src/XAI/components/Mono.tsx)                               | MIT                  |
| `DeepSeekIcon`   | `deepseek`    | `#4D6BFE`    | [lobe-icons `DeepSeek` `Color`](https://github.com/lobehub/lobe-icons/blob/7b99c6da401e58a966f9f6f3373b000be01b14ba/src/DeepSeek/components/Color.tsx)                   | MIT                  |
| `MistralIcon`    | `mistral`     | `#FA500F`    | [lobe-icons `Mistral` `Color`](https://github.com/lobehub/lobe-icons/blob/7b99c6da401e58a966f9f6f3373b000be01b14ba/src/Mistral/components/Color.tsx) and `Mono`          | MIT                  |
| `MetaIcon`       | `meta`        | `#0082FB`    | [lobe-icons `Meta` `Color`](https://github.com/lobehub/lobe-icons/blob/7b99c6da401e58a966f9f6f3373b000be01b14ba/src/Meta/components/Color.tsx) and `Mono`                | MIT                  |
| `QwenIcon`       | `qwen`        | `#6950EF`    | [simple-icons 16.40.0 `qwen.svg`](https://github.com/simple-icons/simple-icons/blob/16.40.0/icons/qwen.svg), in its simple-icons brand hex                               | CC0-1.0              |
| `GitHubIcon`     | `github`      | none         | [simple-icons 16.40.0 `github.svg`](https://github.com/simple-icons/simple-icons/blob/16.40.0/icons/github.svg) (the Invertocat mark)                                    | CC0-1.0              |

Notes:

- **t3code** (`pingdotgg/t3code`, MIT, Copyright (c) 2026 T3 Tools Inc.): the Claude spark keeps
  t3code's `#d97757` fill and `0 0 256 257` viewBox, the OpenAI mark its `100 100 411 411`
  viewBox. t3code's Anthropic, OpenRouter and Ollama marks are themselves from simple-icons, so
  those are taken from simple-icons directly.
- **lobe-icons** (`lobehub/lobe-icons`, MIT, Copyright (c) 2023 LobeHub): the `Color` component's
  paths and gradients, with lobe's per-instance gradient ids replaced by local ids that sutlac
  makes unique per rendered icon. Gemini, Mistral and Meta use lobe's `Mono` component for
  `mono`; DeepSeek's `mono` is its colour path in `currentColor` (the same path as lobe's `Mono`).
- **simple-icons** (CC0-1.0): none of the icons used has its own `license` entry in
  simple-icons' data, so the project's CC0 dedication applies. Single-path marks in
  `currentColor`; Qwen in its simple-icons hex. GitHub's mark is near-black (`#181717`) in
  simple-icons; it is drawn in `currentColor` so it stays visible in the dark theme. GitHub's
  [logo guidelines](https://github.com/logos) apply to its use.
- **ARF** is Konvotech's own logo, copied from baklava; it is not licensed to third parties (see
  `../LICENSE`).
- **Brand colours.** Marks without a distinctive colour have `brandColor: null` and draw in
  `currentColor`. The colour marks keep their brand fills. For the multi-colour marks (Gemini, Mistral, Meta)
  `brandColor` is the mark's main colour. None of these brands publishes a
  dark-theme variant of its mark in these sources, so the colour marks look the same in both
  themes; pass `mono` to draw any of them in `currentColor`.
- **Skipped:** none. Every requested logo had an openly licensed source.

All product names, logos and brands are property of their respective owners. Their use here
identifies the corresponding harness or model vendor and does not imply endorsement; follow each
brand's guidelines when displaying them.

To update an icon, copy the new artwork from one of these sources into its module in
`src/brands/`, update this table and `../NOTICE`, and run the tests.
