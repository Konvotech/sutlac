// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FullPageSpinner } from "./full-page-spinner.js";

describe("FullPageSpinner", () => {
  afterEach(() => cleanup());

  it("fills the viewport with one labelled status", () => {
    const { rerender } = render(<FullPageSpinner />);
    const status = screen.getByRole("status");
    expect(screen.getAllByRole("status")).toHaveLength(1);
    expect(status.textContent).toBe("Loading");
    expect(status.className).toContain("min-h-svh");
    const icon = status.querySelector("svg");
    expect(icon?.getAttribute("aria-hidden")).toBe("true");
    expect(icon?.getAttribute("class")).toContain("animate-spin");
    expect(icon?.getAttribute("class")).toContain("motion-reduce:animate-none");

    rerender(<FullPageSpinner label="Signing you in" />);
    expect(screen.getByRole("status").textContent).toBe("Signing you in");
  });
});
