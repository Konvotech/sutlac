// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "./native-select.js";

describe("NativeSelect", () => {
  afterEach(cleanup);

  it("renders a native select with options, groups and the chevron icon", () => {
    const onChange = vi.fn();
    const { container } = render(
      <NativeSelect aria-label="Status" size="sm" defaultValue="todo" onChange={onChange}>
        <NativeSelectOption value="todo">Todo</NativeSelectOption>
        <NativeSelectOptGroup label="Finished">
          <NativeSelectOption value="done">Done</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>,
    );

    const select = screen.getByRole<HTMLSelectElement>("combobox", { name: "Status" });
    expect(select.dataset.slot).toBe("native-select");
    expect(select.dataset.size).toBe("sm");
    expect(select.value).toBe("todo");
    expect(screen.getByRole("group", { name: "Finished" }).dataset.slot).toBe(
      "native-select-optgroup",
    );
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      "Todo",
      "Done",
    ]);
    const wrapper = container.querySelector('[data-slot="native-select-wrapper"]');
    expect(wrapper?.querySelector('svg[data-slot="native-select-icon"]')).not.toBeNull();

    fireEvent.change(select, { target: { value: "done" } });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(select.value).toBe("done");
  });
});
