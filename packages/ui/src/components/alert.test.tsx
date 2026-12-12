// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Alert, AlertAction, AlertDescription, AlertTitle, alertVariants } from "./alert.js";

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

  it("keeps the action in the corner by default and reserves room for it", () => {
    render(
      <Alert>
        <AlertTitle>Update available</AlertTitle>
        <AlertAction>
          <button type="button">Update</button>
        </AlertAction>
      </Alert>,
    );
    const action = screen.getByRole("button", { name: "Update" }).parentElement!;
    expect(action.getAttribute("data-slot")).toBe("alert-action");
    expect(action.getAttribute("data-placement")).toBe("corner");
    expect(action.className.split(" ")).toEqual(expect.arrayContaining(["absolute", "right-3"]));
    expect(screen.getByRole("alert").className).toContain(
      "has-[[data-slot=alert-action]:not([data-placement=below])]:pr-18",
    );
  });

  it('puts the action in the flow, under the description, with placement="below"', () => {
    render(
      <Alert>
        <svg />
        <AlertTitle>The run failed</AlertTitle>
        <AlertDescription>The sandbox ran out of memory.</AlertDescription>
        <AlertAction placement="below">
          <button type="button">Retry</button>
          <button type="button">Open logs</button>
        </AlertAction>
      </Alert>,
    );
    const alert = screen.getByRole("alert");
    const action = screen.getByRole("button", { name: "Retry" }).parentElement!;
    expect(action.getAttribute("data-placement")).toBe("below");
    expect(action.className.split(" ")).not.toContain("absolute");
    expect(action.className.split(" ")).toEqual(
      expect.arrayContaining(["flex", "flex-wrap", "mt-2", "group-has-[>svg]/alert:col-start-2"]),
    );
    // Last in the alert, after the description.
    expect(alert.lastElementChild).toBe(action);
    // The padding for a corner action only applies to a corner action.
    expect(alert.className).not.toContain("has-data-[slot=alert-action]:pr-18");
  });

  it("renders the title as a heading through render", () => {
    render(
      <Alert>
        <AlertTitle render={<h3 />}>Build failed</AlertTitle>
        <AlertTitle>Plain</AlertTitle>
      </Alert>,
    );
    const heading = screen.getByRole("heading", { level: 3, name: "Build failed" });
    expect(heading.getAttribute("data-slot")).toBe("alert-title");
    expect(heading.className).toContain("font-medium");
    expect(screen.getByText("Plain").tagName).toBe("DIV");
    expect(screen.getByText("Plain").getAttribute("data-slot")).toBe("alert-title");
  });
});
