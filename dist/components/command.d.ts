import * as React from "react";
import { Command as CommandPrimitive, useCommandState } from "cmdk";
import { Dialog } from "./dialog.js";
declare function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>): React.JSX.Element;
type CommandProps = React.ComponentProps<typeof CommandPrimitive>;
declare function CommandDialog({ title: titleProp, description: descriptionProp, children, className, showCloseButton, filter, shouldFilter, loop, value, onValueChange, commandProps, ...props }: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
    title?: string;
    description?: string;
    className?: string;
    showCloseButton?: boolean;
    /** Replaces cmdk's fuzzy ranking, which also accepts letters scattered across an item. */
    filter?: CommandProps["filter"];
    /**
     * `false` turns cmdk's filtering and sorting off, for palettes that match and order their
     * items themselves (render only the items that match).
     */
    shouldFilter?: CommandProps["shouldFilter"];
    /** Arrow keys wrap around from the last item to the first. */
    loop?: CommandProps["loop"];
    /** The selected (highlighted) item's value, controlled. */
    value?: CommandProps["value"];
    onValueChange?: CommandProps["onValueChange"];
    /** Any other prop of the inner `Command` (`vimBindings`, `disablePointerSelection`, …). */
    commandProps?: Omit<CommandProps, "children">;
    children: React.ReactNode;
}): React.JSX.Element;
declare function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>): React.JSX.Element;
declare function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>): React.JSX.Element;
declare function CommandEmpty({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>): React.JSX.Element;
declare function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>): React.JSX.Element;
declare function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>): React.JSX.Element;
declare function CommandItem({ className, children, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>): React.JSX.Element;
declare function CommandShortcut({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator, useCommandState, };
