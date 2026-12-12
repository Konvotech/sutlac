// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useHighlightedCode } from "../hooks/use-highlighted-code.js";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "./code-block.js";

const source = 'const greeting = "hello";\nconsole.log(greeting);\n';

function Highlighted() {
  const lines = useHighlightedCode(source, "ts");
  return (
    <CodeBlock>
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}

describe("CodeBlock", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders a header, numbered lines and copies the value", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });

    const { container } = render(
      <CodeBlock variant="destructive" size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>example.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={source} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>{source}</CodeBlockContent>
      </CodeBlock>,
    );

    const root = container.querySelector('[data-slot="code-block"]');
    expect(root?.getAttribute("data-variant")).toBe("destructive");
    expect(root?.getAttribute("data-size")).toBe("sm");
    expect(screen.getByText("example.ts").getAttribute("data-slot")).toBe("code-block-title");
    expect(
      container.querySelector('[data-slot="code-block-content"]')?.hasAttribute("data-numbered"),
    ).toBe(true);
    // The trailing newline does not produce an extra line.
    const lines = container.querySelectorAll('[data-slot="code-block-line"]');
    expect([...lines].map((line) => line.textContent)).toEqual([
      'const greeting = "hello";',
      "console.log(greeting);",
    ]);

    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenCalledWith(source);
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy();
  });

  it("highlights code with shiki once the language loads", async () => {
    const { container } = render(<Highlighted />);

    // Plain lines first, then one span per token.
    expect(container.querySelectorAll('[data-slot="code-block-line"]')).toHaveLength(2);
    await waitFor(
      () => {
        expect(
          container.querySelectorAll('[data-slot="code-block-line-content"] span').length,
        ).toBeGreaterThan(2);
      },
      { timeout: 5000 },
    );
    expect(container.textContent).toContain("console.log(greeting);");
  });

  it("colours the code with the highlight function once it answers", async () => {
    const highlight = vi.fn(async (code: string, language: string) =>
      code.split("\n").map((line) => (
        <span key={line} data-testid="token" data-language={language}>
          {line}
        </span>
      )),
    );
    const { container } = render(
      <CodeBlock>
        <CodeBlockContent language="ts" highlight={highlight}>
          {source}
        </CodeBlockContent>
      </CodeBlock>,
    );
    const content = container.querySelector<HTMLElement>('[data-slot="code-block-content"]')!;
    // Plain until the highlighter answers.
    expect(content.textContent).toBe(source);
    expect(content.hasAttribute("data-highlighted")).toBe(false);
    expect(content.dataset.language).toBe("ts");

    const tokens = await screen.findAllByTestId("token");
    // One line per node, without a line for the trailing newline.
    expect(tokens.map((token) => token.textContent)).toEqual([
      'const greeting = "hello";',
      "console.log(greeting);",
    ]);
    expect(container.querySelectorAll('[data-slot="code-block-line"]')).toHaveLength(2);
    expect(content.hasAttribute("data-highlighted")).toBe(true);
    expect(highlight).toHaveBeenCalledTimes(1);
    expect(highlight).toHaveBeenCalledWith(source.trimEnd(), "ts");
  });

  it("stays plain without a language, for a language the highlighter does not know, when it fails and for long code", async () => {
    const unknown = vi.fn(() => null);
    const failing = vi.fn(() => Promise.reject(new Error("no grammar")));
    const never = vi.fn(() => [<b key="0">x</b>]);
    const { container } = render(
      <>
        <CodeBlock>
          <CodeBlockContent highlight={never}>{source}</CodeBlockContent>
        </CodeBlock>
        <CodeBlock>
          <CodeBlockContent language="brainfuck" highlight={unknown}>
            {source}
          </CodeBlockContent>
        </CodeBlock>
        <CodeBlock>
          <CodeBlockContent language="ts" highlight={failing}>
            {source}
          </CodeBlockContent>
        </CodeBlock>
        <CodeBlock>
          <CodeBlockContent language="ts" highlight={never} highlightMaxLength={10}>
            {source}
          </CodeBlockContent>
        </CodeBlock>
      </>,
    );
    await waitFor(() => expect(failing).toHaveBeenCalled());
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(never).not.toHaveBeenCalled();
    expect(unknown).toHaveBeenCalledTimes(1);
    for (const content of container.querySelectorAll('[data-slot="code-block-content"]')) {
      expect(content.textContent).toBe(source);
      expect(content.hasAttribute("data-highlighted")).toBe(false);
    }
  });

  it("does not run the highlighter again for a new function with the same code", async () => {
    const calls = vi.fn();
    function Block({ tick }: { tick: number }) {
      return (
        <CodeBlock data-tick={tick}>
          <CodeBlockContent
            language="ts"
            highlight={(code) => {
              calls();
              return code.split("\n");
            }}
          >
            {source}
          </CodeBlockContent>
        </CodeBlock>
      );
    }
    const view = render(<Block tick={0} />);
    await waitFor(() => expect(view.container.querySelector("[data-highlighted]")).not.toBeNull());
    view.rerender(<Block tick={1} />);
    view.rerender(<Block tick={2} />);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(calls).toHaveBeenCalledTimes(1);
  });
});
