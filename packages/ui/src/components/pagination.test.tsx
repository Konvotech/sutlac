// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination.js";

describe("Pagination", () => {
  afterEach(cleanup);

  it("renders page links with the current page marked", () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="?page=1" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="?page=1">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="?page=2" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="?page=3" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );

    expect(screen.getByRole("navigation", { name: "pagination" }).dataset.slot).toBe("pagination");
    // Base UI's Button gives the anchor role="button" (nativeButton={false}), so query by text.
    const link = (text: string) => screen.getByText(text).closest("a")!;
    const current = link("2");
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(current.dataset.slot).toBe("pagination-link");
    expect(current.getAttribute("href")).toBe("?page=2");
    expect(link("1").getAttribute("aria-current")).toBeNull();
    expect(screen.getByLabelText("Go to previous page").textContent).toContain("Previous");
    expect(screen.getByLabelText("Go to next page").getAttribute("href")).toBe("?page=3");
    expect(
      screen.getByText("More pages").closest('[data-slot="pagination-ellipsis"]'),
    ).not.toBeNull();
  });
});
