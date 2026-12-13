"use client";

import * as React from "react";
import { cn } from "../lib/utils.js";
import * as ResizablePrimitive from "react-resizable-panels";

function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn(
        // A `maximized` panel is laid over the group; the others keep their place and state
        // underneath, out of sight and out of the tab order.
        "flex h-full w-full aria-[orientation=vertical]:flex-col has-[>[data-maximized]]:relative [&:has(>[data-maximized])>:not([data-maximized])]:invisible [&>[data-maximized]]:absolute! [&>[data-maximized]]:inset-0! [&>[data-maximized]]:z-30",
        className,
      )}
      {...props}
    />
  );
}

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
   * The size an `open`-controlled panel opens at when `open` turns `true`, instead of the size
   * it had before it closed: a number of pixels or a string such as `"50%"`, as for
   * `defaultSize`. A function is called at that moment, so it can read a width the app
   * remembers or pick one for what is being shown (half the group for a run); returning
   * `undefined` falls back to the last size. Opening by dragging is the user's size, and
   * mounting open uses `defaultSize`. To resize a panel that is already open, use `panelRef`.
   */
  openSize?: number | string | (() => number | string | undefined);
  /**
   * Lays the panel over its whole group. The other panels and the handles stay mounted at
   * their sizes (with their scroll position and what is typed in them) but are hidden and
   * cannot be reached until the panel is put back.
   */
  maximized?: boolean;
};

function ResizablePanel({
  open,
  onOpenChange,
  openSize,
  maximized = false,
  panelRef,
  onResize,
  collapsible,
  collapsedSize,
  defaultSize,
  ...props
}: ResizablePanelProps) {
  const controlled = open !== undefined;
  const handle = React.useRef<ResizablePrimitive.PanelImperativeHandle | null>(null);
  const setHandle = React.useCallback(
    (value: ResizablePrimitive.PanelImperativeHandle | null) => {
      handle.current = value;
      if (typeof panelRef === "function") panelRef(value);
      else if (panelRef) panelRef.current = value;
    },
    [panelRef],
  );
  // As it was when the panel mounted: a panel that starts closed starts at its collapsed size,
  // and `defaultSize` is what it opens to.
  const [startsOpen] = React.useState(open !== false);
  const hasBeenOpen = React.useRef(startsOpen);
  const openRef = React.useRef(open);
  openRef.current = open;
  // What the panel was last brought to, or reported: only a change of `open` moves it.
  const told = React.useRef(open);
  // Read when the panel opens, so a new function each render does not move it.
  const openSizeRef = React.useRef(openSize);
  openSizeRef.current = openSize;

  React.useEffect(() => {
    if (open === undefined || told.current === open) return;
    told.current = open;
    const panel = handle.current;
    if (!panel) return;
    try {
      if (!open) {
        if (!panel.isCollapsed()) panel.collapse();
      } else if (panel.isCollapsed()) {
        const pick = openSizeRef.current;
        const size = typeof pick === "function" ? pick() : pick;
        if (size !== undefined) panel.resize(size);
        else if (!hasBeenOpen.current && defaultSize !== undefined) panel.resize(defaultSize);
        else panel.expand();
      }
    } catch {
      // The group has not laid the panel out yet: `onResize` reports where it ends up.
    }
  }, [open, defaultSize]);

  const handleResize: NonNullable<ResizablePrimitive.PanelProps["onResize"]> = (
    size,
    id,
    previous,
  ) => {
    onResize?.(size, id, previous);
    if (!controlled) return;
    let shown: boolean;
    try {
      const panel = handle.current;
      if (!panel) return;
      shown = !panel.isCollapsed();
    } catch {
      // Not laid out yet (or no layout at all, as in jsdom): nothing to report.
      return;
    }
    if (shown) hasBeenOpen.current = true;
    told.current = shown;
    // Dragged shut, or dragged back out of the edge.
    if (shown !== openRef.current) onOpenChange?.(shown);
  };

  return (
    <ResizablePrimitive.Panel
      data-slot="resizable-panel"
      data-maximized={maximized ? "" : undefined}
      {...(controlled ? { "data-state": open ? "open" : "closed" } : null)}
      panelRef={setHandle}
      onResize={handleResize}
      collapsible={collapsible ?? (controlled ? true : undefined)}
      collapsedSize={collapsedSize}
      defaultSize={controlled && !startsOpen ? (collapsedSize ?? 0) : defaultSize}
      {...props}
    />
  );
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean;
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        "relative flex w-px items-center justify-center bg-border ring-offset-background after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
        className,
      )}
      {...props}
    >
      {withHandle && <div className="z-10 flex h-6 w-1 shrink-0 rounded-lg bg-border" />}
    </ResizablePrimitive.Separator>
  );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup, type ResizablePanelProps };
