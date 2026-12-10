// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AspectRatio } from "./aspect-ratio.js";

describe("AspectRatio", () => {
  afterEach(cleanup);

  it("sets the ratio as a CSS variable used by the aspect class", () => {
    render(
      <AspectRatio ratio={16 / 9} className="rounded-lg">
        <span>Media</span>
      </AspectRatio>,
    );
    const box = screen.getByText("Media").parentElement!;
    expect(box.getAttribute("data-slot")).toBe("aspect-ratio");
    expect(box.style.getPropertyValue("--ratio")).toBe(String(16 / 9));
    expect(box.className).toContain("aspect-(--ratio)");
    expect(box.className).toContain("rounded-lg");
  });
});
