"use client";

import * as React from "react";
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller as usePrimitiveMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller";

import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import { DownArrow as ArrowDown, ArrowUp } from "@konvotech/sutlac-icons";
import { prefersReducedMotion } from "../lib/motion.js";

/** What the styled parts need to know about their provider. */
const MessageScrollerSettingsContext = React.createContext<{ autoScroll: boolean }>({
  autoScroll: false,
});

type MessageScrollerProviderProps = Omit<
  React.ComponentProps<typeof MessageScrollerPrimitive.Provider>,
  "defaultScrollPosition"
> & {
  /**
   * Where the scroller is when its first items come in. `end` (default): at the latest message,
   * as a chat opens. `start`: at the first item, for a transcript that is read from the top (a
   * finished run, a log); with `autoScroll` it starts following once the reader reaches the
   * end. `last-anchor`: the last `scrollAnchor` item at the top, when what follows it does not
   * fit the viewport.
   */
  defaultScrollPosition?: "start" | "end" | "last-anchor";
};

function MessageScrollerProvider({
  autoScroll = false,
  defaultScrollPosition = "end",
  ...props
}: MessageScrollerProviderProps) {
  const settings = React.useMemo(() => ({ autoScroll }), [autoScroll]);
  return (
    <MessageScrollerSettingsContext.Provider value={settings}>
      <MessageScrollerPrimitive.Provider
        autoScroll={autoScroll}
        defaultScrollPosition={defaultScrollPosition}
        {...props}
      />
    </MessageScrollerSettingsContext.Provider>
  );
}

/**
 * The scroller's commands (`scrollToEnd`, `scrollToMessage`, `scrollToStart`) and `atEnd`: true
 * when nothing is below the viewport, including while it follows new content at the end. A
 * component that reads `atEnd` re-renders when it changes. Use inside `MessageScrollerProvider`.
 */
function useMessageScroller() {
  const commands = usePrimitiveMessageScroller();
  const atEnd = !useMessageScrollerScrollable().end;
  return React.useMemo(() => ({ ...commands, atEnd }), [commands, atEnd]);
}

const TOWARDS_END_KEYS = new Set(["ArrowDown", "PageDown", "End"]);

type ScrollMetrics = Pick<HTMLElement, "scrollHeight" | "scrollTop" | "clientHeight">;

/** Whether a viewport is overscrolled past its end (the iOS rubber band), where a bounce must not be interrupted. */
function isPastEnd({ scrollHeight, scrollTop, clientHeight }: ScrollMetrics): boolean {
  return scrollTop > scrollHeight - clientHeight + 1;
}

/** Whether a key press scrolls a viewport towards its end (or not at all). */
function scrollsTowardsEnd(key: string, shiftKey: boolean): boolean {
  return TOWARDS_END_KEYS.has(key) || (key === " " && !shiftKey);
}

/**
 * Keeps an `autoScroll` scroller following new content when the user wheels, swipes or presses a
 * key towards the end while already there.
 *
 * The headless scroller stops following on any wheel, touch move or scroll key, and only resumes
 * on a scroll event that lands at the end. Scrolling down at the end moves nothing, so no such
 * event comes: a trackpad's momentum, a second swipe or a press on End would leave a live
 * transcript behind until the user jumps to the end. Here a gesture that does not move away from
 * the end puts the scroller back in its following state, so only scrolling up stops following.
 */
function useFollowAtEnd(enabled: boolean) {
  const { scrollToEnd } = usePrimitiveMessageScroller();
  const { autoScroll } = React.useContext(MessageScrollerSettingsContext);
  // The scroller's last word on whether there is more below, read when an event comes in: the
  // headless handler has just stopped following by then, but the state is still from before.
  const atEnd = !useMessageScrollerScrollable().end;
  const atEndRef = React.useRef(atEnd);
  React.useLayoutEffect(() => {
    atEndRef.current = atEnd;
  }, [atEnd]);
  const touchY = React.useRef<number | null>(null);

  return React.useMemo(() => {
    const follow = (viewport: HTMLElement) => {
      if (!enabled || !autoScroll || !atEndRef.current || isPastEnd(viewport)) return;
      // A visible spacer means the scroller holds a message at the top (`scrollAnchor`) and the
      // end is empty space below it; jumping to the end would collapse it, so leave that alone.
      const spacer = viewport.querySelector<HTMLElement>("[data-message-scroller-spacer]");
      if (spacer && !spacer.hidden) return;
      scrollToEnd({ behavior: "auto" });
    };
    return {
      onWheel: (event: React.WheelEvent<HTMLElement>) => {
        if (event.deltaY >= 0) follow(event.currentTarget);
      },
      onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
        if (scrollsTowardsEnd(event.key, event.shiftKey)) follow(event.currentTarget);
      },
      onTouchStart: (event: React.TouchEvent<HTMLElement>) => {
        touchY.current = event.touches[0]?.clientY ?? null;
      },
      onTouchMove: (event: React.TouchEvent<HTMLElement>) => {
        const y = event.touches[0]?.clientY;
        if (y === undefined) return;
        // A finger moving down scrolls the content towards its start.
        const towardsStart = touchY.current !== null && y > touchY.current;
        touchY.current = y;
        if (!towardsStart) follow(event.currentTarget);
      },
    };
  }, [enabled, autoScroll, scrollToEnd]);
}

function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className,
      )}
      {...props}
    />
  );
}

type MessageScrollerViewportProps = React.ComponentProps<
  typeof MessageScrollerPrimitive.Viewport
> & {
  /** `hidden` (default) hides the scrollbar; `visible` shows the platform's (or `scrollbars.css`) one. */
  scrollbar?: "hidden" | "visible";
  /** Fade the content out towards the bottom edge while there is more below. Default `true`. */
  fade?: boolean;
  /**
   * Keep following new content when the user wheels, swipes or presses a key towards the end while
   * already there (only with `autoScroll`). Default `true`; `false` stops following on any of
   * these, as the headless scroller does.
   */
  followAtEnd?: boolean;
};

function MessageScrollerViewport({
  className,
  scrollbar = "hidden",
  fade = true,
  followAtEnd = true,
  onWheel,
  onKeyDown,
  onTouchStart,
  onTouchMove,
  ...props
}: MessageScrollerViewportProps) {
  const follow = useFollowAtEnd(followAtEnd);
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      data-scrollbar={scrollbar}
      data-fade={fade ? "" : undefined}
      className={cn(
        // A transcript scrolls up and down only. `overflow-y-auto` alone would compute
        // `overflow-x` to `auto` too, so anything wider than the column (a long unbroken line,
        // a hidden label past a truncated title) would let a diagonal swipe pan the feed
        // sideways, and on iOS it stays panned.
        "size-full min-h-0 min-w-0 overflow-x-hidden overflow-y-auto overscroll-contain contain-content",
        fade && "scroll-fade-b",
        scrollbar === "hidden" && "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
      onWheel={(event) => {
        follow.onWheel(event);
        onWheel?.(event);
      }}
      onKeyDown={(event) => {
        follow.onKeyDown(event);
        onKeyDown?.(event);
      }}
      onTouchStart={(event) => {
        follow.onTouchStart(event);
        onTouchStart?.(event);
      }}
      onTouchMove={(event) => {
        follow.onTouchMove(event);
        onTouchMove?.(event);
      }}
      {...props}
    />
  );
}

const CONTENT_GAPS = {
  none: "gap-0",
  sm: "gap-3",
  md: "gap-5",
  lg: "gap-8",
} as const;

function MessageScrollerContent({
  className,
  gap = "lg",
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content> & {
  /**
   * Space between the items: `none` (0), `sm` (0.75rem), `md` (1.25rem) or `lg` (2rem, the
   * default). Use `none` when the items space themselves.
   */
  gap?: keyof typeof CONTENT_GAPS;
}) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      data-gap={gap}
      // `clip`, not `hidden`: it creates no scroll container, so nothing can scroll it sideways
      // and `position: sticky` inside still works. It clips at the padding box, so focus rings
      // and shadows inside the column's padding stay visible.
      className={cn(
        "flex h-max min-h-full min-w-0 flex-col overflow-x-clip",
        CONTENT_GAPS[gap],
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerItem({
  className,
  contentVisibility = true,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item> & {
  /** Force the item to lay out at its real height instead of a
   * `content-visibility: auto` placeholder while off-screen. Disable for the
   * active/growing turn so bottom-following scroll reads a correct
   * `scrollHeight` and does not jump once the turn renders. */
  contentVisibility?: boolean;
}) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        "min-w-0 shrink-0",
        contentVisibility && "[contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerButton({
  direction = "end",
  behavior = prefersReducedMotion() ? "auto" : "smooth",
  className,
  children,
  render,
  appearance = "icon",
  label,
  variant = appearance === "label" ? "outline" : "secondary",
  size = appearance === "label" ? "sm" : "icon-sm",
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Button> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size"> & {
    /**
     * `icon` (default): a round arrow button, named for screen readers. `label`: a pill with the
     * arrow and a visible label ("Jump to latest" / "Jump to start", or `label`).
     */
    appearance?: "icon" | "label";
    /** The text of the `label` appearance, and the accessible name of the `icon` one. */
    label?: React.ReactNode;
  }) {
  const strings = useStrings();
  const text = label ?? (direction === "end" ? strings.jumpToLatest : strings.jumpToStart);
  const icon =
    direction === "end" ? (
      <ArrowDown aria-hidden="true" data-icon-state="end" />
    ) : (
      <ArrowUp aria-hidden="true" data-icon-state="start" />
    );
  return (
    <MessageScrollerPrimitive.Button
      data-slot="message-scroller-button"
      data-direction={direction}
      data-variant={variant}
      data-size={size}
      data-appearance={appearance}
      direction={direction}
      behavior={behavior}
      className={cn(
        appearance === "label" && "z-10 rounded-full shadow-md dark:bg-card dark:hover:bg-muted",
        "absolute inset-s-1/2 -translate-x-1/2 border-border bg-background text-foreground transition-[translate,scale,opacity] duration-200 motion-reduce:transition-none hover:bg-muted hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-400 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2",
        className,
      )}
      render={render ?? <Button variant={variant} size={size} />}
      {...props}
    >
      {children ??
        (appearance === "label" ? (
          <>
            {icon}
            {text}
          </>
        ) : (
          <>
            {icon}
            <span className="sr-only">
              {label ?? (direction === "end" ? strings.scrollToEnd : strings.scrollToStart)}
            </span>
          </>
        ))}
    </MessageScrollerPrimitive.Button>
  );
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
};
