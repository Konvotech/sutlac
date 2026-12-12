import * as React from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
type DrawerContextProps = {
    hasSnapPoints: boolean;
    modal: DrawerPrimitive.Root.Props["modal"];
    showSwipeHandle: boolean;
    swipeDirection: NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>;
};
declare function useDrawer(): DrawerContextProps;
declare function Drawer({ modal, showSwipeHandle, snapPoints, swipeDirection, ...props }: DrawerPrimitive.Root.Props & {
    showSwipeHandle?: boolean;
}): React.JSX.Element;
declare function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props): React.JSX.Element;
declare function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props): React.JSX.Element;
declare function DrawerClose({ ...props }: DrawerPrimitive.Close.Props): React.JSX.Element;
declare function DrawerOverlay({ className, ...props }: DrawerPrimitive.Backdrop.Props): React.JSX.Element;
declare function DrawerSwipeHandle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DrawerContent({ className, children, fitSnapPoint, ...props }: DrawerPrimitive.Popup.Props & {
    /**
     * With `snapPoints`: end the content at the edge of the screen instead of at the end of the
     * full-height drawer. A drawer resting on a lower snap point is pushed partly off screen (by
     * `--drawer-snap-point-offset`, which every child can read); this pads that part away, so a
     * `DrawerBody` scrolls within what is visible and a `DrawerFooter` stays on screen.
     */
    fitSnapPoint?: boolean;
}): React.JSX.Element;
declare function DrawerHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/**
 * The scrolling part of a drawer, between the header and the footer. As the last child of a
 * bottom drawer it keeps clear of the home indicator.
 */
declare function DrawerBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DrawerFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props): React.JSX.Element;
declare function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props): React.JSX.Element;
export { Drawer, DrawerPortal, DrawerOverlay, DrawerSwipeHandle, DrawerTrigger, DrawerClose, DrawerContent, DrawerBody, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription, useDrawer, };
