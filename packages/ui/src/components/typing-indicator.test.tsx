// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TypingIndicator } from "./typing-indicator.js";

describe("TypingIndicator", () => {
  afterEach(cleanup);

  it("is a status with three decorative dots and a spoken label", () => {
    render(<TypingIndicator />);
    const status = screen.getByRole("status");
    expect(status.dataset.slot).toBe("typing-indicator");
    expect(status.dataset.variant).toBe("bubble");
    expect(status.textContent).toBe("Typing");
    const dots = status.querySelectorAll('[data-slot="typing-indicator-dot"]');
    expect(dots).toHaveLength(3);
    for (const dot of dots) {
      expect(dot.getAttribute("aria-hidden")).toBe("true");
      // Still dots, without the pulse, under reduced motion.
      expect(dot.className.split(" ")).toEqual(
        expect.arrayContaining(["animate-pulse", "motion-reduce:animate-none"]),
      );
    }
    expect([...dots].map((dot) => (dot as HTMLElement).style.animationDelay)).toEqual([
      "0ms",
      "160ms",
      "320ms",
    ]);
  });

  it("takes its label and a plain variant", () => {
    render(<TypingIndicator label="The assistant is writing" variant="plain" className="ml-1" />);
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("The assistant is writing");
    expect(status.dataset.variant).toBe("plain");
    expect(status.className.split(" ")).toContain("ml-1");
  });
});
