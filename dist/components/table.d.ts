import * as React from "react";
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
declare function Table({ className, frame, containerClassName, ...props }: TableProps): React.JSX.Element;
type TableHeaderProps = React.ComponentProps<"thead"> & {
    /**
     * `"caps"`: small uppercase labels (11px, semibold, wider tracking, muted) in the header row's
     * `TableHead`s, for dense admin tables. The default keeps the regular `text-sm` labels.
     */
    variant?: "default" | "caps";
};
declare function TableHeader({ className, variant, ...props }: TableHeaderProps): React.JSX.Element;
declare function TableBody({ className, ...props }: React.ComponentProps<"tbody">): React.JSX.Element;
declare function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">): React.JSX.Element;
declare function TableRow({ className, ...props }: React.ComponentProps<"tr">): React.JSX.Element;
declare function TableHead({ className, ...props }: React.ComponentProps<"th">): React.JSX.Element;
declare function TableCell({ className, ...props }: React.ComponentProps<"td">): React.JSX.Element;
declare function TableCaption({ className, ...props }: React.ComponentProps<"caption">): React.JSX.Element;
export type { TableProps, TableHeaderProps };
export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
