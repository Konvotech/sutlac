// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { StringsProvider } from "../lib/strings.js";
import { FileButton } from "./file-button.js";

afterEach(() => cleanup());

function fileInput(container: HTMLElement) {
  return container.querySelector<HTMLInputElement>('[data-slot="file-button-input"]')!;
}

function choose(input: HTMLInputElement, files: File[]) {
  Object.defineProperty(input, "files", { value: files, configurable: true });
  fireEvent.change(input);
}

describe("FileButton", () => {
  it("is a button named Upload with an icon, over a hidden file input", () => {
    const { container } = render(<FileButton onFiles={() => {}} accept="image/*" />);
    const button = screen.getByRole("button", { name: "Upload" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.querySelector("svg")).not.toBeNull();
    const input = fileInput(container);
    expect(input.hidden).toBe(true);
    expect(input.accept).toBe("image/*");
    expect(input.multiple).toBe(false);
  });

  it("opens the picker on click", () => {
    const { container } = render(<FileButton onFiles={() => {}} />);
    const click = vi.spyOn(fileInput(container), "click");
    fireEvent.click(screen.getByRole("button"));
    expect(click).toHaveBeenCalledOnce();
  });

  it("does not open the picker when onClick prevents it, or while disabled", () => {
    const { container, rerender } = render(
      <FileButton onFiles={() => {}} onClick={(event) => event.preventDefault()} />,
    );
    const click = vi.spyOn(fileInput(container), "click");
    fireEvent.click(screen.getByRole("button"));
    expect(click).not.toHaveBeenCalled();

    rerender(<FileButton onFiles={() => {}} disabled />);
    expect(fileInput(container).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button"));
    expect(click).not.toHaveBeenCalled();
  });

  it("hands back the chosen files and clears the input", () => {
    const onFiles = vi.fn();
    const { container } = render(<FileButton onFiles={onFiles} multiple />);
    const input = fileInput(container);
    expect(input.multiple).toBe(true);
    const files = [new File(["a"], "a.txt"), new File(["b"], "b.txt")];
    choose(input, files);
    expect(onFiles).toHaveBeenCalledWith(files);
    expect(input.value).toBe("");

    choose(input, []);
    expect(onFiles).toHaveBeenCalledOnce();
  });

  it("takes its text from children or StringsProvider, and drops the icon with icon={null}", () => {
    render(
      <StringsProvider strings={{ upload: "Hochladen" }}>
        <FileButton onFiles={() => {}} />
        <FileButton onFiles={() => {}} icon={null} variant="outline" size="sm">
          Add file
        </FileButton>
      </StringsProvider>,
    );
    expect(screen.getByRole("button", { name: "Hochladen" })).toBeTruthy();
    const add = screen.getByRole("button", { name: "Add file" });
    expect(add.querySelector("svg")).toBeNull();
    expect(add.className).toContain("border-border");
  });
});
