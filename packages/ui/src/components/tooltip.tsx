import * as React from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils.js";

const tooltipContentVariants = cva(
  "inline-flex w-fit max-w-xs origin-(--transform-origin) items-center motion-reduce:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
  {
    variants: {
      variant: {
        default:
          "gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm",
        card: "min-w-44 flex-col gap-0.5 rounded-lg border bg-popover px-3 py-2 text-center text-xs text-popover-foreground shadow-md",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type TooltipTapMode = boolean | "auto";

type TooltipTapContextValue = {
  openOnTap: TooltipTapMode;
  isOpen: () => boolean;
  setOpen: (open: boolean) => void;
  /**
   * Keeps a tooltip a tap just opened open through the click that follows the tap (`true`), or
   * lets clicks on the trigger close it again (`false`).
   */
  holdOpen: (hold: boolean) => void;
  triggerRef: React.RefObject<Element | null>;
};

/**
 * How long a tap-opened tooltip waits for the click that follows the tap. Browsers send it right
 * after the finger is lifted, or about 300ms later on a page that still waits for a double tap;
 * none comes when the tap lands on a `disabled` button.
 */
const TAP_CLICK_WINDOW_MS = 1000;

const TooltipTapContext = React.createContext<TooltipTapContextValue | null>(null);
/** The provider's default for `openOnTap`. */
const TooltipTapDefaultContext = React.createContext<TooltipTapMode>("auto");

function TooltipProvider({
  delay = 0,
  openOnTap = "auto",
  ...props
}: TooltipPrimitive.Provider.Props & {
  /** The default `openOnTap` of the tooltips inside; see `Tooltip`. */
  openOnTap?: TooltipTapMode;
}) {
  return (
    <TooltipTapDefaultContext.Provider value={openOnTap}>
      <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />
    </TooltipTapDefaultContext.Provider>
  );
}

/** Tapping it does something already: an enabled button, link or form control. */
function isActionable(element: Element): boolean {
  if (element.getAttribute("aria-disabled") === "true") return false;
  if (element.matches("a[href], summary")) return true;
  if (element.matches("button, input, select, textarea"))
    return !(element as HTMLButtonElement).disabled;
  const role = element.getAttribute("role");
  return role != null && /^(button|link|menuitem|tab|switch|checkbox|radio|option)/.test(role);
}

/** The trigger sits inside something a tap acts on: a link, a button, a menu item, … */
function hasActionableAncestor(element: Element): boolean {
  for (let node = element.parentElement; node; node = node.parentElement) {
    if (isActionable(node)) return true;
  }
  return false;
}

function Tooltip({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  openOnTap: openOnTapProp,
  ...props
}: TooltipPrimitive.Root.Props & {
  /**
   * Touch screens have no hover, so a tooltip never shows there by itself. `"auto"` (default)
   * opens it on a tap when the tap does nothing else: the trigger is a disabled button
   * (`aria-disabled`, see `Button focusableWhenDisabled`), a wrapper around one, or plain content
   * such as an info icon, and it is not inside a link, a button or another element with an
   * interactive role. `true` also opens it on triggers that act on a tap; `false` never. Another
   * tap, on the trigger or anywhere else, closes it.
   *
   * A trigger inside an element that only has a click handler (a clickable table row or card
   * without a role) can't be told apart from plain content: pass `openOnTap={false}` there, or
   * the tap opens the tooltip and runs the row's handler too.
   */
  openOnTap?: TooltipTapMode;
}) {
  const inherited = React.useContext(TooltipTapDefaultContext);
  const openOnTap = openOnTapProp ?? inherited;
  const [openState, setOpenState] = React.useState(defaultOpen);
  const open = openProp ?? openState;
  const openRef = React.useRef(open);
  openRef.current = open;
  const triggerRef = React.useRef<Element | null>(null);
  const [openedByTap, setOpenedByTap] = React.useState(false);
  // Set while a tooltip a tap opened waits for the click that follows the tap.
  const holdRef = React.useRef(false);

  const onOpenChangeRef = React.useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;
  const context = React.useMemo<TooltipTapContextValue>(
    () => ({
      openOnTap,
      isOpen: () => openRef.current,
      setOpen: (next) => {
        setOpenedByTap(next);
        setOpenState(next);
        // A tap is not one of Base UI's reasons to open or close: report it as `none`, with
        // details of the same shape (nothing to cancel, the state is already set).
        const details = {
          reason: "none",
          event: new Event("tap"),
          trigger: triggerRef.current ?? undefined,
          cancel() {},
          allowPropagation() {},
          isCanceled: false,
          isPropagationAllowed: false,
        };
        (onOpenChangeRef.current as ((open: boolean, details: unknown) => void) | undefined)?.(
          next,
          details,
        );
      },
      holdOpen: (hold) => {
        holdRef.current = hold;
      },
      triggerRef,
    }),
    [openOnTap],
  );

  // A tooltip opened by a tap closes on the next tap anywhere else (one on the trigger toggles).
  React.useEffect(() => {
    if (!open || !openedByTap) return;
    const close = (event: PointerEvent) => {
      if (event.target instanceof Node && triggerRef.current?.contains(event.target)) return;
      context.setOpen(false);
    };
    document.addEventListener("pointerdown", close, true);
    return () => document.removeEventListener("pointerdown", close, true);
  }, [open, openedByTap, context]);

  return (
    <TooltipTapContext.Provider value={context}>
      <TooltipPrimitive.Root
        data-slot="tooltip"
        open={open}
        onOpenChange={(next, details) => {
          // Base UI closes a tooltip on a click on its trigger. The click that ends the tap which
          // just opened it is not a request to close it again.
          if (!next && holdRef.current && details.reason === "trigger-press") {
            details.cancel();
            return;
          }
          onOpenChange?.(next, details);
          if (details.isCanceled) return;
          if (!next) setOpenedByTap(false);
          setOpenState(next);
        }}
        {...props}
      />
    </TooltipTapContext.Provider>
  );
}

function TooltipTrigger({ ref, ...props }: TooltipPrimitive.Trigger.Props) {
  const tap = React.useContext(TooltipTapContext);
  const elementRef = React.useRef<Element | null>(null);
  const setRef = React.useCallback(
    (element: Element | null) => {
      elementRef.current = element;
      if (tap) tap.triggerRef.current = element;
      if (typeof ref === "function") ref(element as never);
      else if (ref) (ref as React.RefObject<Element | null>).current = element;
    },
    [ref, tap],
  );

  // Native listeners: a disabled Base UI button swallows the React click and pointerdown
  // handlers that are passed to it, but the tap still has to reach the tooltip.
  React.useEffect(() => {
    const element = elementRef.current;
    if (!element || !tap || tap.openOnTap === false) return;
    let releaseTimer: ReturnType<typeof setTimeout> | undefined;
    // Whether it was open when the finger went down: the press itself may close it (Base UI's
    // closeOnClick) before the finger is lifted.
    let wasOpen = false;
    // A tap opened the tooltip and its click has not been dispatched yet.
    let awaitingClick = false;
    const release = () => {
      clearTimeout(releaseTimer);
      awaitingClick = false;
      tap.holdOpen(false);
    };
    const isTouch = (event: Event) => (event as PointerEvent).pointerType === "touch";
    const onPointerDown = (event: Event) => {
      if (isTouch(event)) wasOpen = tap.isOpen();
    };
    const onPointerUp = (event: Event) => {
      if (!isTouch(event)) return;
      if (tap.openOnTap === "auto" && (isActionable(element) || hasActionableAncestor(element)))
        return;
      const next = !wasOpen;
      release();
      // Open now, and keep it open through the click that follows: Chromium sends that click
      // as a separate task, which may run before or after React has shown the tooltip, and
      // Base UI closes a tooltip on a click on its trigger. No click comes when the finger lands
      // on a `disabled` button, so the hold also ends after a while.
      if (next) {
        awaitingClick = true;
        tap.holdOpen(true);
        releaseTimer = setTimeout(release, TAP_CLICK_WINDOW_MS);
      }
      tap.setOpen(next);
    };
    const onClick = () => {
      if (!awaitingClick) return;
      awaitingClick = false;
      // After this click has reached every handler, Base UI's (React's, at the root) included.
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(release, 0);
    };
    element.addEventListener("pointerdown", onPointerDown);
    element.addEventListener("pointerup", onPointerUp);
    element.addEventListener("click", onClick);
    return () => {
      release();
      element.removeEventListener("pointerdown", onPointerDown);
      element.removeEventListener("pointerup", onPointerUp);
      element.removeEventListener("click", onClick);
    };
  }, [tap]);

  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" ref={setRef as never} {...props} />;
}

function TooltipContent({
  className,
  variant = "default",
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> &
  VariantProps<typeof tooltipContentVariants>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn("z-50", tooltipContentVariants({ variant }), className)}
          {...props}
        >
          {children}
          {variant === "default" && (
            <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" />
          )}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, tooltipContentVariants };
