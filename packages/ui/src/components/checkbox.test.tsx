// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Checkbox } from "./checkbox.js";

describe("Checkbox", () => {
  afterEach(cleanup);

  it("renders an unchecked checkbox and toggles it on click", () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Accept terms" onCheckedChange={onCheckedChange} />);

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox.getAttribute("data-slot")).toBe("checkbox");
    expect(checkbox.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(checkbox);

    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    expect(checkbox.hasAttribute("data-checked")).toBe(true);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    const indicator = checkbox.querySelector('[data-slot="checkbox-indicator"]');
    expect(indicator?.querySelector("svg")).not.toBeNull();
  });

  it("does not toggle when disabled", () => {
    render(<Checkbox aria-label="Disabled" disabled defaultChecked />);
    const checkbox = screen.getByRole("checkbox", { name: "Disabled" });
    fireEvent.click(checkbox);
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    expect(checkbox.getAttribute("aria-disabled")).toBe("true");
  });
});
