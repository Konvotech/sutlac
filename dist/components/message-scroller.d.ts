import * as React from "react";
import { MessageScroller as MessageScrollerPrimitive, useMessageScrollerScrollable, useMessageScrollerVisibility } from "@shadcn/react/message-scroller";
import { Button } from "./button.js";
type MessageScrollerProviderProps = Omit<React.ComponentProps<typeof MessageScrollerPrimitive.Provider>, "defaultScrollPosition"> & {
    /**
     * Where the scroller is when its first items come in. `end` (default): at the latest message,
     * as a chat opens. `start`: at the first item, for a transcript that is read from the top (a
     * finished run, a log); with `autoScroll` it starts following once the reader reaches the
     * end. `last-anchor`: the last `scrollAnchor` item at the top, when what follows it does not
     * fit the viewport.
     */
    defaultScrollPosition?: "start" | "end" | "last-anchor";
};
declare function MessageScrollerProvider({ autoScroll, defaultScrollPosition, ...props }: MessageScrollerProviderProps): React.JSX.Element;
/**
 * The scroller's commands (`scrollToEnd`, `scrollToMessage`, `scrollToStart`) and `atEnd`: true
 * when nothing is below the viewport, including while it follows new content at the end. A
 * component that reads `atEnd` re-renders when it changes. Use inside `MessageScrollerProvider`.
 */
declare function useMessageScroller(): {
    atEnd: boolean;
    scrollToEnd: (options?: import("@shadcn/react/message-scroller").MessageScrollerScrollOptions) => boolean;
    scrollToMessage: (messageId: string, options?: import("@shadcn/react/message-scroller").MessageScrollerScrollOptions) => boolean;
    scrollToStart: (options?: import("@shadcn/react/message-scroller").MessageScrollerScrollOptions) => boolean;
};
declare function MessageScroller({ className, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Root>): React.JSX.Element;
type MessageScrollerViewportProps = React.ComponentProps<typeof MessageScrollerPrimitive.Viewport> & {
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
declare function MessageScrollerViewport({ className, scrollbar, fade, followAtEnd, onWheel, onKeyDown, onTouchStart, onTouchMove, ...props }: MessageScrollerViewportProps): React.JSX.Element;
declare const CONTENT_GAPS: {
    readonly none: "gap-0";
    readonly sm: "gap-3";
    readonly md: "gap-5";
    readonly lg: "gap-8";
};
declare function MessageScrollerContent({ className, gap, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Content> & {
    /**
     * Space between the items: `none` (0), `sm` (0.75rem), `md` (1.25rem) or `lg` (2rem, the
     * default). Use `none` when the items space themselves.
     */
    gap?: keyof typeof CONTENT_GAPS;
}): React.JSX.Element;
declare function MessageScrollerItem({ className, contentVisibility, scrollAnchor, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Item> & {
    /** Force the item to lay out at its real height instead of a
     * `content-visibility: auto` placeholder while off-screen. Disable for the
     * active/growing turn so bottom-following scroll reads a correct
     * `scrollHeight` and does not jump once the turn renders. */
    contentVisibility?: boolean;
}): React.JSX.Element;
declare function MessageScrollerButton({ direction, behavior, className, children, render, appearance, label, variant, size, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Button> & Pick<React.ComponentProps<typeof Button>, "variant" | "size"> & {
    /**
     * `icon` (default): a round arrow button, named for screen readers. `label`: a pill with the
     * arrow and a visible label ("Jump to latest" / "Jump to start", or `label`).
     */
    appearance?: "icon" | "label";
    /** The text of the `label` appearance, and the accessible name of the `icon` one. */
    label?: React.ReactNode;
}): React.JSX.Element;
export { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility, };
