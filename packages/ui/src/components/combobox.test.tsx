// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./combobox.js";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

function Example({ onValueChange }: { onValueChange?: (value: string | null) => void }) {
  return (
    <Combobox items={frameworks} onValueChange={onValueChange}>
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

// Base UI only opens the popup for real typing, which carries an `inputType`.
function type(input: HTMLElement, value: string) {
  fireEvent.input(input, { target: { value }, inputType: "insertText" });
}

describe("Combobox", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders an input inside an input group with a trigger", () => {
    render(<Example />);
    const input = screen.getByRole("combobox");
    expect(input.getAttribute("placeholder")).toBe("Select a framework");
    expect(input.closest('[data-slot="input-group"]')).not.toBeNull();
    // The trigger renders as the input group's icon button that opens the listbox.
    const trigger = document.querySelector('[data-slot="input-group-button"]');
    expect(trigger?.getAttribute("aria-haspopup")).toBe("listbox");
  });

  it("filters the list as you type and selects an item", async () => {
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    const input = screen.getByRole("combobox");

    await act(async () => {
      type(input, "nu");
    });

    const options = await screen.findAllByRole("option");
    expect(options.map((option) => option.textContent)).toEqual(["Nuxt.js"]);
    expect(options[0]!.getAttribute("data-slot")).toBe("combobox-item");

    await act(async () => {
      fireEvent.click(options[0]!);
    });
    expect(onValueChange).toHaveBeenCalledWith("Nuxt.js", expect.anything());
    expect((input as HTMLInputElement).value).toBe("Nuxt.js");
  });

  it("shows the empty state when nothing matches", async () => {
    render(<Example />);
    await act(async () => {
      type(screen.getByRole("combobox"), "zzz");
    });
    expect((await screen.findByText("No items found.")).getAttribute("data-slot")).toBe(
      "combobox-empty",
    );
  });
});
