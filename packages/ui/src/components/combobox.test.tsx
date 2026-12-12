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

  it("names the clear button, by default and with clearLabel", () => {
    const { unmount } = render(
      <Combobox items={frameworks} defaultValue="Remix">
        <ComboboxInput showClear />
      </Combobox>,
    );
    const clear = screen.getByRole("button", { name: "Clear" });
    expect(clear.getAttribute("data-slot")).toBe("combobox-clear");
    expect(clear.querySelector("svg")!.getAttribute("aria-hidden")).toBe("true");
    unmount();

    render(
      <Combobox items={frameworks} defaultValue="Remix">
        <ComboboxInput showClear clearLabel="Clear the framework" />
      </Combobox>,
    );
    expect(screen.getByRole("button", { name: "Clear the framework" })).toBeTruthy();
  });

  it("shows a named spinner while loading", () => {
    const { rerender } = render(
      <Combobox items={frameworks}>
        <ComboboxInput loading loadingLabel="Loading suggestions" />
      </Combobox>,
    );
    const spinner = screen.getByRole("status", { name: "Loading suggestions" });
    expect(spinner.getAttribute("data-slot")).toBe("combobox-loading");
    expect(spinner.closest('[data-slot="input-group-addon"]')).not.toBeNull();
    rerender(
      <Combobox items={frameworks}>
        <ComboboxInput />
      </Combobox>,
    );
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("lets Escape through to what is around it when the list is closed", async () => {
    const onKeyDown = vi.fn();
    const onValueChange = vi.fn();
    render(
      <div onKeyDown={onKeyDown}>
        <Combobox items={frameworks} defaultValue="Remix" onValueChange={onValueChange}>
          <ComboboxInput />
          <ComboboxContent>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>,
    );
    const input = screen.getByRole("combobox") as HTMLInputElement;
    expect(input.value).toBe("Remix");

    // Open: Escape closes the list and goes no further.
    await act(async () => {
      type(input, "Rem");
    });
    await screen.findAllByRole("option");
    await act(async () => {
      fireEvent.keyDown(input, { key: "Escape" });
    });
    await vi.waitFor(() => expect(screen.queryByRole("option")).toBeNull());
    expect(onKeyDown).not.toHaveBeenCalled();

    // Closed: Escape clears the field (the ARIA pattern) and is not stopped.
    await act(async () => {
      fireEvent.keyDown(input, { key: "Escape" });
    });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith(null, expect.anything());
    expect(input.value).toBe("");
  });

  it("keeps the value on Escape with clearOnEscape={false}", async () => {
    const onKeyDown = vi.fn();
    const onValueChange = vi.fn();
    render(
      <div onKeyDown={onKeyDown}>
        <Combobox
          items={frameworks}
          defaultValue="Remix"
          clearOnEscape={false}
          onValueChange={onValueChange}
        >
          <ComboboxInput />
        </Combobox>
      </div>,
    );
    const input = screen.getByRole("combobox") as HTMLInputElement;
    await act(async () => {
      fireEvent.keyDown(input, { key: "Escape" });
    });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(input.value).toBe("Remix");
  });

  describe("Enter in a form", () => {
    function Form({ onSubmit, children }: { onSubmit: () => void; children?: React.ReactNode }) {
      return (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <Combobox items={frameworks} name="framework">
            <ComboboxInput />
            <ComboboxContent>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          {children}
        </form>
      );
    }

    it("submits a form whose only text field is the combobox", async () => {
      const onSubmit = vi.fn();
      const { container } = render(<Form onSubmit={onSubmit} />);
      // Base UI's own hidden input is what stops the browser's implicit submission.
      expect(container.querySelectorAll("form input:not([type=hidden])")).toHaveLength(2);
      const input = screen.getByRole("combobox");
      await act(async () => {
        fireEvent.keyDown(input, { key: "Enter" });
      });
      expect(onSubmit).toHaveBeenCalledTimes(1);
      await act(async () => {
        fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
        fireEvent.keyDown(input, { key: "a" });
      });
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it("selects the highlighted item instead of submitting", async () => {
      const onSubmit = vi.fn();
      render(<Form onSubmit={onSubmit} />);
      const input = screen.getByRole("combobox") as HTMLInputElement;
      await act(async () => {
        type(input, "nu");
      });
      await screen.findAllByRole("option");
      await act(async () => {
        fireEvent.keyDown(input, { key: "ArrowDown" });
      });
      await act(async () => {
        fireEvent.keyDown(input, { key: "Enter" });
      });
      expect(onSubmit).not.toHaveBeenCalled();
      expect(input.value).toBe("Nuxt.js");
    });

    it("leaves forms with a submit button or other text fields to the browser", async () => {
      const onSubmit = vi.fn();
      const withButton = render(
        <Form onSubmit={onSubmit}>
          <button type="submit">Save</button>
        </Form>,
      );
      await act(async () => {
        fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
      });
      withButton.unmount();

      render(
        <Form onSubmit={onSubmit}>
          <input aria-label="Name" />
        </Form>,
      );
      await act(async () => {
        fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
      });
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
