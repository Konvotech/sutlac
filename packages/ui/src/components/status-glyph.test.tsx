// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StatusGlyph, type StatusGlyphStatus } from "./status-glyph.js";

const STATUSES: Record<StatusGlyphStatus, string> = {
  running: "Running",
  failed: "Failed",
  done: "Done",
  cancelled: "Cancelled",
  idle: "Idle",
  unread: "Unread",
  warm: "Warm",
};

describe("StatusGlyph", () => {
  afterEach(cleanup);

  it.each(Object.entries(STATUSES) as [StatusGlyphStatus, string][])(
    "draws %s as an image named %s",
    (status, name) => {
      render(<StatusGlyph status={status} />);
      const glyph = screen.getByRole("img", { name });
      expect(glyph.dataset.slot).toBe("status-glyph");
      expect(glyph.dataset.status).toBe(status);
      expect(glyph.childElementCount).toBe(1);
      // A fixed box, so rows line up whatever the status.
      expect(glyph.className.split(" ")).toEqual(expect.arrayContaining(["size-4", "shrink-0"]));
    },
  );

  it("gives every status its own shape, not only its own colour", () => {
    const shapes = (Object.keys(STATUSES) as StatusGlyphStatus[]).map((status) => {
      const view = render(<StatusGlyph status={status} />);
      const html = view.container
        .querySelector('[data-slot="status-glyph"]')!
        .innerHTML.replace(/\b(?:text|bg|border)-[a-z-]+(?:\/\d+)?/g, "");
      view.unmount();
      return html;
    });
    expect(new Set(shapes).size).toBe(shapes.length);
  });

  it("draws warm in the warm tone, apart from the amber warning", () => {
    const view = render(<StatusGlyph status="warm" />);
    const glyph = view.container.querySelector('[data-slot="status-glyph"]')!;
    expect(glyph.querySelector(".text-warm")).not.toBeNull();
    expect(glyph.querySelector(".text-warning")).toBeNull();
  });

  it("takes another label, or none where the row says the status in text", () => {
    const view = render(<StatusGlyph status="running" label="Working on it" />);
    expect(screen.getByRole("img", { name: "Working on it" })).toBeTruthy();

    view.rerender(<StatusGlyph status="running" label={null} />);
    expect(screen.queryByRole("img")).toBeNull();
    expect(
      view.container.querySelector('[data-slot="status-glyph"]')!.getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("stops the running ripple under reduced motion and keeps the ring", () => {
    const view = render(<StatusGlyph status="running" />);
    const ripple = view.container.querySelector(".animate-ping")!;
    expect(ripple.className.split(" ")).toContain("motion-reduce:hidden");
    expect(view.container.querySelector(".border-2")).not.toBeNull();
  });
});
