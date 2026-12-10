// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Alert, AlertDescription, AlertTitle, alertVariants } from "./alert.js";

const theme = readFileSync(join(__dirname, "../../css/theme.css"), "utf8");

/** The declarations of the first rule whose selector is exactly `selector`. */
function rule(selector: string): string {
  const start = theme.indexOf(`\n${selector} {`);
  expect(start).toBeGreaterThan(-1);
  return theme.slice(start, theme.indexOf("\n}", start));
}

describe("Alert", () => {
  afterEach(cleanup);

  it("renders a titled alert", () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Tokens can be overridden.</AlertDescription>
      </Alert>,
    );
    const alert = screen.getByRole("alert");
    expect(alert.getAttribute("data-slot")).toBe("alert");
    expect(alert.className).toContain("bg-card");
    expect(screen.getByText("Heads up").getAttribute("data-slot")).toBe("alert-title");
  });

  it("has a destructive variant", () => {
    render(<Alert variant="destructive">Build failed</Alert>);
    expect(screen.getByRole("alert").className).toContain("text-destructive");
  });

  it("has an amber warning variant built on the warning tokens", () => {
    render(
      <Alert variant="warning">
        <AlertTitle>Sandbox expires soon</AlertTitle>
        <AlertDescription>Push your branch.</AlertDescription>
      </Alert>,
    );
    const classes = screen.getByRole("alert").className.split(" ");
    expect(classes).toEqual(
      expect.arrayContaining(["border-warning/40", "bg-warning/10", "text-warning-foreground"]),
    );
    expect(classes).not.toContain("bg-card");
    expect(alertVariants({ variant: "warning" })).toContain(
      "*:data-[slot=alert-description]:text-warning-foreground/85",
    );
  });

  it("defines the warning tokens for both themes and maps them for Tailwind", () => {
    for (const selector of [":root", ".dark"]) {
      expect(rule(selector)).toMatch(/--warning: oklch\(/);
      expect(rule(selector)).toMatch(/--warning-foreground: oklch\(/);
    }
    expect(theme).toContain("--color-warning: var(--warning);");
    expect(theme).toContain("--color-warning-foreground: var(--warning-foreground);");
  });
});
