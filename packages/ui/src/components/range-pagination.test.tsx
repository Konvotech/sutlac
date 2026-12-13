// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { StringsProvider } from "../lib/strings.js";
import { getPageRange, RangePagination } from "./range-pagination.js";

afterEach(() => cleanup());

describe("getPageRange", () => {
  it("counts pages and the rows on the current one", () => {
    expect(getPageRange(1, 20, 143)).toEqual({ page: 1, pages: 8, from: 1, to: 20 });
    expect(getPageRange(8, 20, 143)).toEqual({ page: 8, pages: 8, from: 141, to: 143 });
    expect(getPageRange(1, 20, 0)).toEqual({ page: 1, pages: 1, from: 0, to: 0 });
  });

  it("keeps the page inside the list", () => {
    expect(getPageRange(12, 20, 143)).toEqual({ page: 8, pages: 8, from: 141, to: 143 });
    expect(getPageRange(0, 20, 143).page).toBe(1);
  });
});

describe("RangePagination", () => {
  it("shows the range and the page, in a navigation landmark", () => {
    render(<RangePagination page={1} pageSize={20} total={1430} onPageChange={() => {}} />);
    const nav = screen.getByRole("navigation", { name: "Pagination" });
    expect(nav.textContent).toContain("1–20 of 1,430");
    expect(nav.textContent).toContain("1 / 72");
    expect(nav.className).toContain("border-t");
  });

  it("moves a page back and forward, and disables the ends", () => {
    const onPageChange = vi.fn();
    const { rerender } = render(
      <RangePagination page={1} pageSize={20} total={50} onPageChange={onPageChange} />,
    );
    const previous = screen.getByRole("button", { name: "Previous" }) as HTMLButtonElement;
    const next = screen.getByRole("button", { name: "Next" }) as HTMLButtonElement;
    expect(previous.disabled).toBe(true);
    fireEvent.click(next);
    expect(onPageChange).toHaveBeenLastCalledWith(2);

    rerender(<RangePagination page={3} pageSize={20} total={50} onPageChange={onPageChange} />);
    expect(screen.getByText("41–50 of 50")).toBeTruthy();
    expect(next.disabled).toBe(true);
    fireEvent.click(previous);
    expect(onPageChange).toHaveBeenLastCalledWith(2);

    rerender(
      <RangePagination page={2} pageSize={20} total={50} onPageChange={onPageChange} disabled />,
    );
    expect(previous.disabled).toBe(true);
    expect(next.disabled).toBe(true);
  });

  it("says there are no results for an empty list", () => {
    render(<RangePagination page={1} pageSize={20} total={0} onPageChange={() => {}} />);
    expect(screen.getByText("No results")).toBeTruthy();
    expect(screen.getByText("1 / 1")).toBeTruthy();
  });

  it("renders nothing for a single page with hideOnSinglePage", () => {
    const { container, rerender } = render(
      <RangePagination
        page={1}
        pageSize={20}
        total={12}
        onPageChange={() => {}}
        hideOnSinglePage
      />,
    );
    expect(container.innerHTML).toBe("");
    rerender(
      <RangePagination
        page={1}
        pageSize={20}
        total={21}
        onPageChange={() => {}}
        hideOnSinglePage
      />,
    );
    expect(screen.getByRole("navigation")).toBeTruthy();
  });

  it("takes labels, else the StringsProvider strings", () => {
    render(
      <StringsProvider
        strings={{
          previous: "Zurück",
          next: "Weiter",
          pagination: "Seiten",
          pageRange: (from, to, total) => `${from}–${to} von ${total}`,
        }}
      >
        <RangePagination
          page={2}
          pageSize={10}
          total={35}
          onPageChange={() => {}}
          labels={{ next: "Vor", pageOf: (page, pages) => `Seite ${page} von ${pages}` }}
          bordered={false}
        />
      </StringsProvider>,
    );
    const nav = screen.getByRole("navigation", { name: "Seiten" });
    expect(nav.className).not.toContain("border-t");
    expect(screen.getByText("11–20 von 35")).toBeTruthy();
    expect(screen.getByText("Seite 2 von 4")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Zurück" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Vor" })).toBeTruthy();
  });
});
