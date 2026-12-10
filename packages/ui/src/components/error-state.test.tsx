// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ErrorState } from "./error-state.js";

describe("ErrorState", () => {
  afterEach(() => cleanup());

  it("renders the message with a retry button", () => {
    const retry = vi.fn();
    const { container } = render(<ErrorState message="The server is down." retry={retry} />);
    expect(container.querySelector('[data-slot="error-state"]')?.className).toContain("border");
    expect(screen.getByText("Couldn’t load this view").getAttribute("data-slot")).toBe(
      "empty-title",
    );
    expect(screen.getByText("The server is down.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("leaves out the button without retry, and takes its strings as props", () => {
    const { rerender } = render(<ErrorState message="Gone." />);
    expect(screen.queryByRole("button")).toBeNull();

    rerender(
      <ErrorState message="Gone." title="Fehler" retryLabel="Nochmal" retry={() => undefined} />,
    );
    expect(screen.getByText("Fehler")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Nochmal" })).toBeTruthy();
  });
});
