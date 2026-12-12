// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty.js";

function Example({ size }: { size?: "default" | "sm" }) {
  return (
    <Empty size={size} data-testid="empty">
      <EmptyHeader>
        <EmptyMedia variant="icon" data-testid="media">
          <svg />
        </EmptyMedia>
        <EmptyTitle>No runs yet</EmptyTitle>
        <EmptyDescription>Start one from the composer.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

describe("Empty", () => {
  afterEach(cleanup);

  it("is the roomy default", () => {
    render(<Example />);
    const empty = screen.getByTestId("empty");
    expect(empty.getAttribute("data-size")).toBe("default");
    expect(empty.className.split(" ")).toEqual(expect.arrayContaining(["p-12", "gap-4"]));
    expect(screen.getByText("No runs yet").className.split(" ")).toContain("text-lg");
  });

  it('has a compact size="sm" for panels, which its parts follow', () => {
    render(<Example size="sm" />);
    const empty = screen.getByTestId("empty");
    expect(empty.getAttribute("data-size")).toBe("sm");
    expect(empty.className.split(" ")).toEqual(
      expect.arrayContaining(["group/empty", "data-[size=sm]:p-6", "data-[size=sm]:gap-3"]),
    );
    expect(screen.getByText("No runs yet").className).toContain(
      "group-data-[size=sm]/empty:text-sm",
    );
    expect(screen.getByText("Start one from the composer.").className).toContain(
      "group-data-[size=sm]/empty:text-xs/relaxed",
    );
    expect(screen.getByTestId("media").className).toContain("group-data-[size=sm]/empty:size-8");
  });
});
