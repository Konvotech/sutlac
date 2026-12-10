// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Calendar } from "./calendar.js";

// CalendarDayButton marks each day with its locale date string.
const dayButton = (date: Date) => `button[data-day="${date.toLocaleDateString()}"]`;

describe("Calendar", () => {
  afterEach(cleanup);

  it("renders the month grid with navigation and reports the clicked day", () => {
    const onSelect = vi.fn();
    const { container } = render(
      <Calendar mode="single" defaultMonth={new Date(2026, 0, 1)} onSelect={onSelect} />,
    );

    expect(screen.getByRole("grid", { name: "January 2026" })).toBeTruthy();
    expect(container.querySelector('[data-slot="calendar"]')).not.toBeNull();
    expect(screen.getByRole("button", { name: /previous month/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /next month/i })).toBeTruthy();

    const day = container.querySelector<HTMLButtonElement>(dayButton(new Date(2026, 0, 15)));
    expect(day?.textContent).toBe("15");
    fireEvent.click(day!);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect((onSelect.mock.calls[0]![0] as Date).getDate()).toBe(15);
  });

  it("marks the selected day and range", () => {
    const { container } = render(
      <>
        <Calendar mode="single" month={new Date(2026, 0, 1)} selected={new Date(2026, 0, 15)} />
        <Calendar
          mode="range"
          month={new Date(2026, 1, 1)}
          selected={{ from: new Date(2026, 1, 2), to: new Date(2026, 1, 4) }}
        />
      </>,
    );
    const attr = (date: Date, name: string) =>
      container.querySelector(dayButton(date))!.getAttribute(name);
    expect(attr(new Date(2026, 0, 15), "data-selected-single")).toBe("true");
    expect(attr(new Date(2026, 1, 2), "data-range-start")).toBe("true");
    expect(attr(new Date(2026, 1, 3), "data-range-middle")).toBe("true");
    expect(attr(new Date(2026, 1, 4), "data-range-end")).toBe("true");
  });
});
