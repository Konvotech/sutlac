// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FormError, TextAreaField, TextField } from "./form-field.js";

describe("TextField", () => {
  afterEach(() => cleanup());

  it("associates the label and describes the input with the hint", () => {
    render(<TextField id="email" label="Email" hint="We never share it." type="email" required />);
    const input = screen.getByLabelText("Email");
    expect(input.tagName).toBe("INPUT");
    expect(input.id).toBe("email");
    expect(input.getAttribute("type")).toBe("email");
    expect(input.hasAttribute("required")).toBe(true);
    const hint = screen.getByText("We never share it.");
    expect(hint.id).toBe("email-hint");
    expect(input.getAttribute("aria-describedby")).toBe("email-hint");
    expect(hint.className).toContain("text-xs");
    expect(screen.getByText("Email").getAttribute("data-slot")).toBe("field-label");
  });

  it("generates an id, and keeps the caller's aria-describedby", () => {
    render(<TextField label="Name" hint="Your full name." aria-describedby="name-error" />);
    const input = screen.getByLabelText("Name");
    expect(input.id).not.toBe("");
    expect(input.getAttribute("aria-describedby")).toBe(`name-error ${input.id}-hint`);
  });

  it("has no description without a hint", () => {
    render(<TextField id="plain" label="Plain" />);
    expect(screen.getByLabelText("Plain").hasAttribute("aria-describedby")).toBe(false);
  });
});

describe("TextAreaField", () => {
  afterEach(() => cleanup());

  it("associates the label and the hint with a textarea", () => {
    render(<TextAreaField id="notes" label="Notes" hint="Markdown works." rows={4} />);
    const textarea = screen.getByLabelText("Notes");
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea.getAttribute("rows")).toBe("4");
    expect(textarea.getAttribute("aria-describedby")).toBe("notes-hint");
  });
});

describe("FormError", () => {
  afterEach(() => cleanup());

  it("announces a message and renders nothing without one", () => {
    const { container, rerender } = render(<FormError message={null} />);
    expect(container.innerHTML).toBe("");
    rerender(<FormError message="" />);
    expect(container.innerHTML).toBe("");
    rerender(<FormError message="Wrong password." />);
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe("Wrong password.");
    expect(alert.className).toContain("text-destructive");
  });
});
