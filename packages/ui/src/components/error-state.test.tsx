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

  it("has a border by default and none with bordered={false}", () => {
    const { container, rerender } = render(<ErrorState message="No network." />);
    const state = () => container.querySelector('[data-slot="error-state"]')!;
    expect(state().className.split(" ")).toContain("border");
    expect(state().getAttribute("data-size")).toBe("default");
    rerender(<ErrorState message="No network." bordered={false} />);
    expect(state().className.split(" ")).not.toContain("border");
  });

  it("has a compact size for panels", () => {
    const { container } = render(<ErrorState size="sm" message="No network." retry={() => {}} />);
    const state = container.querySelector('[data-slot="error-state"]')!;
    expect(state.getAttribute("data-size")).toBe("sm");
    expect(state.className.split(" ")).toEqual(
      expect.arrayContaining(["data-[size=sm]:p-6", "data-[size=sm]:gap-3"]),
    );
    expect(screen.getByRole("button", { name: "Retry" }).className.split(" ")).toContain("h-8");
  });
});
