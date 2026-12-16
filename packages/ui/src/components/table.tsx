import * as React from "react";

import { cn } from "../lib/utils.js";

type TableProps = React.ComponentProps<"table"> & {
  /**
   * Whether the table draws its own frame: a bordered, rounded card with a shadow and `my-4`
   * around it (the default). Pass `false` for a table that already sits in a `Card` or a bordered
   * box; the container then only scrolls sideways.
   */
  frame?: boolean;
  /** Classes for the scrolling container around the `table`, merged after the frame's. */
  containerClassName?: string;
};

function Table({ className, frame = true, containerClassName, ...props }: TableProps) {
  return (
    <div
      data-slot="table-container"
      data-frame={frame ? undefined : "false"}
      className={cn(
        "relative w-full overflow-x-auto",
        frame && "my-4 rounded-lg border bg-card shadow-xs",
        containerClassName,
      )}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

type TableHeaderProps = React.ComponentProps<"thead"> & {
  /**
   * `"caps"`: small uppercase labels (11px, semibold, wider tracking, muted) in the header row's
   * `TableHead`s, for dense admin tables. The default keeps the regular `text-sm` labels.
   */
  variant?: "default" | "caps";
};

function TableHeader({ className, variant = "default", ...props }: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      data-variant={variant}
      className={cn("group/table-header [&_tr]:border-b", className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-9 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        // The caps header (`<TableHeader variant="caps">`).
        "group-data-[variant=caps]/table-header:text-[11px] group-data-[variant=caps]/table-header:font-semibold group-data-[variant=caps]/table-header:tracking-wider group-data-[variant=caps]/table-header:text-muted-foreground group-data-[variant=caps]/table-header:uppercase",
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", className)}
      {...props}
    />
  );
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export type { TableProps, TableHeaderProps };
export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
