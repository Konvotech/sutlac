import * as React from "react";
import { MessageScroller as MessageScrollerPrimitive, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility } from "@shadcn/react/message-scroller";
import { Button } from "./button.js";
declare function MessageScrollerProvider(props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>): React.JSX.Element;
declare function MessageScroller({ className, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Root>): React.JSX.Element;
declare function MessageScrollerViewport({ className, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport>): React.JSX.Element;
declare function MessageScrollerContent({ className, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Content>): React.JSX.Element;
declare function MessageScrollerItem({ className, contentVisibility, scrollAnchor, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Item> & {
    /** Force the item to lay out at its real height instead of a
     * `content-visibility: auto` placeholder while off-screen. Disable for the
     * active/growing turn so bottom-following scroll reads a correct
     * `scrollHeight` and does not jump once the turn renders. */
    contentVisibility?: boolean;
}): React.JSX.Element;
declare function MessageScrollerButton({ direction, behavior, className, children, render, variant, size, ...props }: React.ComponentProps<typeof MessageScrollerPrimitive.Button> & Pick<React.ComponentProps<typeof Button>, "variant" | "size">): React.JSX.Element;
export { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility, };
