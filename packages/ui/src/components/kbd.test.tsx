// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Kbd, KbdGroup } from "./kbd.js";

describe("Kbd", () => {
  afterEach(() => cleanup());

  it("renders keys as kbd elements inside a group", () => {
    const { container } = render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>,
    );

    const group = container.querySelector('[data-slot="kbd-group"]');
    expect(group?.tagName).toBe("KBD");
    const key = screen.getByText("Ctrl");
    expect(key.tagName).toBe("KBD");
    expect(key.getAttribute("data-slot")).toBe("kbd");
    expect(group?.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2);
  });
});
