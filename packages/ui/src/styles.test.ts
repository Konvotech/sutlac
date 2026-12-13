import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compile } from "tailwindcss";
import { describe, expect, it } from "vitest";

const styles = readFileSync(fileURLToPath(new URL("../css/styles.css", import.meta.url)), "utf8");

/** The `@utility` block for `name` in styles.css. */
function utility(name: string): string {
  const start = styles.indexOf(`@utility ${name} {`);
  expect(start, `@utility ${name} in styles.css`).toBeGreaterThan(-1);
  return styles.slice(start, styles.indexOf("\n}", start) + 2);
}

/** The CSS Tailwind generates for `candidates` with styles.css's `sr-only` on top of its own. */
async function build(candidates: string[]): Promise<string> {
  const compiler = await compile(
    `@theme { --breakpoint-sm: 40rem; }\n@tailwind utilities;\n${utility("sr-only")}`,
  );
  return compiler.build(candidates);
}

/** The declarations of the rules for `selector`, in order. */
function declarations(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\:]/g, "\\$&");
  return [...css.matchAll(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`, "g"))]
    .map((match) => match[1]!)
    .join(";");
}

describe("styles.css sr-only", () => {
  it("pins visually hidden text to its containing block's start corner", async () => {
    const css = await build(["sr-only"]);
    const rules = declarations(css, ".sr-only");
    // Tailwind's own rule is still there…
    expect(rules).toMatch(/position:\s*absolute/);
    expect(rules).toMatch(/clip-path:\s*inset\(50%\)|clip:\s*rect\(0,\s*0,\s*0,\s*0\)/);
    // …and the box no longer stays at its static position past a truncated line.
    expect(rules).toMatch(/inset-inline-start:\s*0/);
    expect(rules).toMatch(/top:\s*0/);
  });

  it("applies to variants too", async () => {
    const css = await build(["max-sm:sr-only"]);
    expect(css).toContain("max-sm\\:sr-only");
    const variant = css.slice(css.indexOf("max-sm\\:sr-only"));
    expect(variant).toMatch(/inset-inline-start:\s*0/);
  });

  it("leaves not-sr-only static, so the insets do nothing", async () => {
    const css = await build(["not-sr-only"]);
    const rules = declarations(css, ".not-sr-only");
    expect(rules).toMatch(/position:\s*static/);
    expect(rules).not.toMatch(/inset-inline-start/);
  });
});
