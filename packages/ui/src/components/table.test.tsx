// @vitest-environment jsdom
import type * as React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table.js";

const FRAME = ["my-4", "rounded-lg", "border", "bg-card", "shadow-xs"];
const CAPS = "group-data-[variant=caps]/table-header:uppercase";

function Invoices(props: {
  table?: React.ComponentProps<typeof Table>;
  header?: React.ComponentProps<typeof TableHeader>;
  headClassName?: string;
}) {
  return (
    <Table {...props.table}>
      <TableCaption>Invoices</TableCaption>
      <TableHeader {...props.header}>
        <TableRow>
          <TableHead className={props.headClassName}>Invoice</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV001</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

function container(): HTMLElement {
  return screen.getByRole("table").parentElement!;
}

describe("Table", () => {
  afterEach(() => cleanup());

  it("frames itself by default", () => {
    render(<Invoices />);
    const box = container();
    expect(box.getAttribute("data-slot")).toBe("table-container");
    expect(box.hasAttribute("data-frame")).toBe(false);
    for (const name of [...FRAME, "relative", "w-full", "overflow-x-auto"]) {
      expect(box.classList.contains(name), name).toBe(true);
    }
  });

  it("drops the frame with frame={false} but still scrolls sideways", () => {
    render(<Invoices table={{ frame: false }} />);
    const box = container();
    expect(box.getAttribute("data-frame")).toBe("false");
    for (const name of FRAME) expect(box.classList.contains(name), name).toBe(false);
    expect(box.className).toBe("relative w-full overflow-x-auto");
  });

  it("merges containerClassName after the frame's classes", () => {
    render(<Invoices table={{ containerClassName: "my-0 rounded-none max-h-80" }} />);
    const box = container();
    expect(box.classList.contains("my-4")).toBe(false);
    expect(box.classList.contains("rounded-lg")).toBe(false);
    for (const name of ["my-0", "rounded-none", "max-h-80", "border", "bg-card"]) {
      expect(box.classList.contains(name), name).toBe(true);
    }
  });

  it("passes className and the table props to the table element", () => {
    render(<Invoices table={{ className: "table-fixed", "aria-label": "Invoices table" }} />);
    const table = screen.getByRole("table", { name: "Invoices table" });
    expect(table.getAttribute("data-slot")).toBe("table");
    expect(table.classList.contains("table-fixed")).toBe(true);
    expect(table.classList.contains("text-sm")).toBe(true);
  });

  it("marks the header's variant, default unless caps is asked for", () => {
    const { rerender } = render(<Invoices />);
    const header = () => screen.getByRole("table").querySelector("thead")!;
    expect(header().getAttribute("data-variant")).toBe("default");
    expect(header().classList.contains("group/table-header")).toBe(true);

    rerender(<Invoices header={{ variant: "caps", className: "sticky top-0" }} />);
    expect(header().getAttribute("data-variant")).toBe("caps");
    expect(header().classList.contains("sticky")).toBe(true);
  });

  it("styles the header cells for the caps variant and keeps their own classes", () => {
    render(<Invoices header={{ variant: "caps" }} headClassName="w-12 text-right" />);
    const head = screen.getByRole("columnheader", { name: "Invoice" });
    expect(head.getAttribute("data-slot")).toBe("table-head");
    expect(head.classList.contains(CAPS)).toBe(true);
    expect(head.classList.contains("text-foreground")).toBe(true);
    expect(head.classList.contains("w-12")).toBe(true);
    expect(head.classList.contains("text-right")).toBe(true);
  });
});
