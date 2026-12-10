# Third-party notices

sutlac (`@konvotech/sutlac`) contains code from the following third-party project. Its licence
applies to that code; the rest of the package is proprietary (see `LICENSE`). The brand logos in
`@konvotech/sutlac-icons/brands`, which `@konvotech/sutlac/components/brand-icon` renders, come
from the further projects listed under [Brand logos](#brand-logos).

## shadcn/ui

- **Source:** https://github.com/shadcn-ui/ui
- **What is used:** the shadcn components in `packages/ui/src/components` are derived from the
  shadcn/ui registry (style `base-vega`), and `packages/ui/css/shadcn.css` is a verbatim copy of
  `tailwind.css` from the `shadcn` npm package (the version is named in that file's header). The
  app composites built on them (`page`, `error-state`, `confirm-dialog`, `form-field`,
  `full-page-spinner`, `hooks/use-document-title`) are Konvotech's own code.
- **Licence:** MIT

```text
MIT License

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

The components use Base UI, Tailwind CSS, sonner and the other packages listed in
`packages/ui/package.json` as npm dependencies; none of their code is copied into this repository,
so their licences come with those packages.

The icons in `packages/icons` (`@konvotech/sutlac-icons`) are licensed separately under CC BY 4.0,
apart from the brand logos below; see `packages/icons/LICENSE` and `packages/icons/NOTICE`.

## Brand logos

`packages/icons/src/brands` (`@konvotech/sutlac-icons/brands`) holds brand logos copied from the
projects below; `packages/icons/brands/SOURCES.md` lists the source of each icon. The ARF logo
(`ArfIcon`) is Konvotech's own. All product names, logos and brands are property of their
respective owners; their use identifies the corresponding products and does not imply
endorsement. None of these licences grants trademark rights.

### t3code

- **Source:** https://github.com/pingdotgg/t3code (`apps/web/src/components/Icons.tsx`)
- **What is used:** the Claude spark (`ClaudeCodeIcon`) and the OpenAI mark (`OpenAIIcon`).
- **Licence:** MIT

```text
MIT License

Copyright (c) 2026 T3 Tools Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### lobe-icons

- **Source:** https://github.com/lobehub/lobe-icons
- **What is used:** the Gemini, xAI, DeepSeek, Mistral and Meta marks (`GeminiIcon`, `XaiIcon`,
  `DeepSeekIcon`, `MistralIcon`, `MetaIcon`).
- **Licence:** MIT

```text
MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Simple Icons

- **Source:** https://github.com/simple-icons/simple-icons
- **What is used:** the opencode, Anthropic, OpenRouter, Ollama and Qwen marks (`OpencodeIcon`,
  `AnthropicIcon`, `OpenRouterIcon`, `OllamaIcon`, `QwenIcon`).
- **Licence:** CC0 1.0 Universal (public domain dedication,
  https://creativecommons.org/publicdomain/zero/1.0/); no notice is required.
