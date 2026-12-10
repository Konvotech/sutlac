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
});
