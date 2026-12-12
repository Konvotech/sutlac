// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./sheet.js";

function Example(props: Partial<React.ComponentProps<typeof SheetContent>>) {
  return (
    <Sheet defaultOpen>
      <SheetContent {...props}>
        <SheetHeader>
          <SheetTitle>Details</SheetTitle>
          <SheetDescription>About this run.</SheetDescription>
        </SheetHeader>
        {props.children}
      </SheetContent>
    </Sheet>
  );
}

describe("Sheet", () => {
  afterEach(cleanup);

  it("is 24rem wide with a close button in the corner by default", () => {
    render(<Example />);
    const sheet = screen.getByRole("dialog", { name: "Details" });
    expect(sheet.getAttribute("data-size")).toBe("sm");
    expect(sheet.className.split(" ")).toContain("data-[side=right]:sm:max-w-sm");
    const close = screen.getByRole("button", { name: "Close" });
    expect(close.getAttribute("data-slot")).toBe("sheet-close");
    expect(close.className.split(" ")).toEqual(expect.arrayContaining(["absolute", "top-4"]));
  });

  it.each([
    ["md", "data-[side=right]:sm:max-w-md"],
    ["lg", "data-[side=right]:sm:max-w-2xl"],
    ["xl", "data-[side=right]:sm:max-w-4xl"],
  ] as const)("is wider with size=%s", (size, expected) => {
    render(<Example size={size} />);
    const classes = screen.getByRole("dialog").className.split(" ");
    expect(classes).toContain(expected);
    expect(classes).not.toContain("data-[side=right]:sm:max-w-sm");
    // Phones keep the 3/4 width.
    expect(classes).toContain("data-[side=right]:w-3/4");
  });

  it('covers the screen with size="full"', () => {
    render(<Example size="full" side="left" />);
    const classes = screen.getByRole("dialog").className.split(" ");
    expect(classes).toEqual(
      expect.arrayContaining(["data-[side=left]:w-full", "data-[side=left]:sm:max-w-full"]),
    );
    expect(classes).not.toContain("data-[side=left]:w-3/4");
    expect(classes).not.toContain("data-[side=left]:sm:max-w-sm");
  });

  it("puts the close button where the content wants it with SheetCloseButton", async () => {
    render(
      <Example showCloseButton={false}>
        <div data-testid="toolbar">
          <SheetCloseButton label="Close the panel" className="text-muted-foreground" />
        </div>
      </Example>,
    );
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(1);
    const close = screen.getByRole("button", { name: "Close the panel" });
    expect(screen.getByTestId("toolbar").contains(close)).toBe(true);
    expect(close.className.split(" ")).not.toContain("absolute");
    expect(close.className.split(" ")).toContain("text-muted-foreground");
    fireEvent.click(close);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
