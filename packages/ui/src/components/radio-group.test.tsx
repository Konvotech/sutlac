// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RadioGroup, RadioGroupItem } from "./radio-group.js";

describe("RadioGroup", () => {
  afterEach(cleanup);

  it("renders radios and checks the one that is clicked", () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="Density" defaultValue="comfortable" onValueChange={onValueChange}>
        <RadioGroupItem value="default" aria-label="Default" />
        <RadioGroupItem value="comfortable" aria-label="Comfortable" />
        <RadioGroupItem value="compact" aria-label="Compact" />
      </RadioGroup>,
    );

    expect(screen.getByRole("radiogroup", { name: "Density" }).dataset.slot).toBe("radio-group");
    const comfortable = screen.getByRole("radio", { name: "Comfortable" });
    const compact = screen.getByRole("radio", { name: "Compact" });
    expect(comfortable.dataset.slot).toBe("radio-group-item");
    expect(comfortable.getAttribute("aria-checked")).toBe("true");
    expect(comfortable.querySelector('[data-slot="radio-group-indicator"]')).not.toBeNull();
    expect(compact.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(compact);

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]![0]).toBe("compact");
    expect(compact.getAttribute("aria-checked")).toBe("true");
    expect(compact.hasAttribute("data-checked")).toBe(true);
    expect(comfortable.getAttribute("aria-checked")).toBe("false");
  });
});
