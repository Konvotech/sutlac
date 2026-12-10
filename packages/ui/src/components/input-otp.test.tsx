// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "./input-otp.js";

function Example({ onChange }: { onChange?: (value: string) => void }) {
  return (
    <InputOTP maxLength={4} aria-label="Code" onChange={onChange}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  );
}

describe("InputOTP", () => {
  beforeEach(() => {
    // input-otp measures the input and probes for password managers; jsdom lacks these.
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    document.elementFromPoint = vi.fn().mockReturnValue(null);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the slots, groups and a separator", () => {
    const { container } = render(<Example />);
    expect(screen.getByRole("textbox", { name: "Code" }).getAttribute("maxlength")).toBe("4");
    expect(container.querySelectorAll('[data-slot="input-otp-slot"]')).toHaveLength(4);
    expect(container.querySelectorAll('[data-slot="input-otp-group"]')).toHaveLength(2);
    expect(screen.getByRole("separator").getAttribute("data-slot")).toBe("input-otp-separator");
  });

  it("fills the slots as digits are typed", async () => {
    const onChange = vi.fn();
    const { container } = render(<Example onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: "Code" });

    await act(async () => {
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: "12" } });
    });

    expect(onChange).toHaveBeenLastCalledWith("12");
    const slots = [...container.querySelectorAll('[data-slot="input-otp-slot"]')];
    expect(slots.map((slot) => slot.textContent)).toEqual(["1", "2", "", ""]);
  });
});
