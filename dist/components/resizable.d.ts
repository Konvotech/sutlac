import * as React from "react";
import * as ResizablePrimitive from "react-resizable-panels";
declare function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps): React.JSX.Element;
type ResizablePanelProps = ResizablePrimitive.PanelProps & {
    /**
     * Whether the panel is open, for a panel a button elsewhere shows and hides (a side panel).
     * The panel is then collapsible: `false` collapses it to `collapsedSize` (0 by default) and
     * `true` brings it back to the size it had, or to `defaultSize` the first time. Dragging it
     * shut or back out is reported through `onOpenChange`.
     */
    open?: boolean;
    /** Called when the user collapses or expands an `open`-controlled panel by dragging or by key. */
    onOpenChange?: (open: boolean) => void;
    /**
     * Lays the panel over its whole group. The other panels and the handles stay mounted at
     * their sizes (with their scroll position and what is typed in them) but are hidden and
     * cannot be reached until the panel is put back.
     */
    maximized?: boolean;
};
declare function ResizablePanel({ open, onOpenChange, maximized, panelRef, onResize, collapsible, collapsedSize, defaultSize, ...props }: ResizablePanelProps): React.JSX.Element;
declare function ResizableHandle({ withHandle, className, ...props }: ResizablePrimitive.SeparatorProps & {
    withHandle?: boolean;
}): React.JSX.Element;
export { ResizableHandle, ResizablePanel, ResizablePanelGroup, type ResizablePanelProps };
