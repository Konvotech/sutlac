// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CopyValue } from "./copy-value.js";
import { toast } from "./sonner.js";

describe("CopyValue", () => {
  const writeText = vi.fn<(text: string) => Promise<void>>();

  beforeEach(() => {
    writeText.mockReset().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    vi.spyOn(toast, "success").mockImplementation(() => "");
    vi.spyOn(toast, "error").mockImplementation(() => "");
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("copies its value on click, with a toast and a check mark for two seconds", async () => {
    vi.useFakeTimers();
    const onCopy = vi.fn();
    render(
      <CopyValue
        value="fix/login-redirect"
        label="Copy branch name"
        copiedMessage="Branch name copied"
        onCopy={onCopy}
      />,
    );
    const button = screen.getByRole("button", { name: "fix/login-redirect, Copy branch name" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.getAttribute("title")).toBe("Copy branch name");
    expect(button.querySelector('[data-slot="copy-value-hint"]')).not.toBeNull();
    expect(button.hasAttribute("data-copied")).toBe(false);

    await act(async () => {
      fireEvent.click(button);
    });
    expect(writeText).toHaveBeenCalledWith("fix/login-redirect");
    expect(toast.success).toHaveBeenCalledWith("Branch name copied");
    expect(onCopy).toHaveBeenCalledWith("fix/login-redirect");
    expect(button.hasAttribute("data-copied")).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(button.hasAttribute("data-copied")).toBe(false);
  });

  it("shows its children instead of the value, and can leave the glyph out", async () => {
    render(
      <CopyValue value="run_0199c2f4" hint={false} icon={<svg data-testid="icon" />}>
        #42
      </CopyValue>,
    );
    const button = screen.getByRole("button", { name: "#42, Copy" });
    expect(screen.getByTestId("icon")).toBeTruthy();
    expect(button.querySelector('[data-slot="copy-value-hint"]')).toBeNull();
    await act(async () => {
      fireEvent.click(button);
    });
    expect(writeText).toHaveBeenCalledWith("run_0199c2f4");
    expect(toast.success).toHaveBeenCalledWith("Copied");
  });

  it("reports a refused clipboard with an error toast", async () => {
    writeText.mockRejectedValue(new Error("denied"));
    const onCopy = vi.fn();
    render(<CopyValue value="abc" onCopy={onCopy} />);
    const button = screen.getByRole("button");
    await act(async () => {
      fireEvent.click(button);
    });
    expect(toast.error).toHaveBeenCalledWith("Could not copy to the clipboard");
    expect(toast.success).not.toHaveBeenCalled();
    expect(onCopy).not.toHaveBeenCalled();
    expect(button.hasAttribute("data-copied")).toBe(false);
  });

  it("skips the toasts with notify={false} and announces the copy itself", async () => {
    render(<CopyValue value="abc" notify={false} copiedMessage="Id copied" />);
    const button = screen.getByRole("button");
    const live = button.querySelector("[aria-live]")!;
    expect(live.textContent).toBe("");
    await act(async () => {
      fireEvent.click(button);
    });
    expect(toast.success).not.toHaveBeenCalled();
    expect(live.textContent).toBe("Id copied");
  });

  it("does not copy when the click handler prevents it", async () => {
    render(<CopyValue value="abc" onClick={(event) => event.preventDefault()} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });
    expect(writeText).not.toHaveBeenCalled();
  });
});
