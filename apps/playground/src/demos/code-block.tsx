import { Terminal } from "@konvotech/sutlac-icons";
import {
  type CodeBlockHighlighter,
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@konvotech/sutlac/components/code-block";
import { useHighlightedCode } from "@konvotech/sutlac/hooks/use-highlighted-code";

const install = "npm install github:Konvotech/sutlac#ui-v0.1.0";

const source = `import { Button } from "@konvotech/sutlac/components/button";

export function Greeting({ name }: { name: string }) {
  return <Button>Hello, {name}!</Button>;
}
`;

const config = `{
  "name": "acme-web",
  "private": true,
  "scripts": { "build": "vite build", "test": "vitest run" }
}
`;

/** shiki and its grammars load the first time a block asks for them, apart from the app's bundle. */
const highlight: CodeBlockHighlighter = (code, language) =>
  import("@konvotech/sutlac/lib/highlighter").then(({ highlightCode }) =>
    highlightCode(code, language),
  );

export function CodeBlockDemo() {
  const lines = useHighlightedCode(source, "tsx");

  return (
    <div className="grid max-w-xl gap-4">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>components/greeting.tsx</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={source} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index} variant={index === 3 ? "highlighted" : "default"}>
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <Terminal />
            Terminal
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={install} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>{install}</CodeBlockContent>
      </CodeBlock>
      {/* `highlight` colours a string of code once the highlighter answers; plain until then. */}
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle className="font-mono font-normal text-muted-foreground">
            json
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={config} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent language="json" highlight={highlight}>
          {config}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  );
}
