import { toast, Toaster as Sonner, type ToasterProps as SonnerToasterProps } from "sonner";
import {
  CheckContained as CheckCircle,
  InformationCircleContained as InfoCircle,
  Loader01 as Spin,
  AlertTriangle as TriangleExclamationErrorWarning,
  XCircleContained as XCircle,
} from "@konvotech/sutlac-icons";

type Offset = SonnerToasterProps["offset"];
type ToasterSide = "top" | "right" | "bottom" | "left";

const SIDES: readonly ToasterSide[] = ["top", "right", "bottom", "left"];

/**
 * Adds the safe-area inset of each side to an `offset` / `mobileOffset` value, filling in
 * sonner's own defaults (24px, and 16px on narrow screens) for the sides it does not set.
 */
function withSafeArea(offset: Offset, fallback: string): Record<ToasterSide, string> {
  const sides = {} as Record<ToasterSide, string>;
  for (const side of SIDES) {
    const value = typeof offset === "object" && offset !== null ? offset[side] : offset;
    const base = value === undefined ? fallback : typeof value === "number" ? `${value}px` : value;
    sides[side] = `calc(env(safe-area-inset-${side}, 0px) + ${base})`;
  }
  return sides;
}

/** sonner's `ToasterProps`, plus `safeArea`. */
type ToasterProps = SonnerToasterProps & {
  /**
   * Measure `offset` and `mobileOffset` from the safe area instead of the viewport edge, so toasts
   * clear the notch, status bar and home indicator when the page draws under them (an installed
   * PWA, or `viewport-fit=cover`). `env(safe-area-inset-*)` is 0 everywhere else, so this changes
   * nothing there. Default `true`; `false` passes the offsets to sonner unchanged.
   */
  safeArea?: boolean;
};

/**
 * The app-wide toast outlet.
 *
 * Unlike the shadcn default, this does not read the theme from `next-themes`: pass `theme`
 * ("light", "dark" or "system", the default) from whatever theme state the app keeps. With
 * next-themes that is `<Toaster theme={useTheme().theme as ToasterProps["theme"]} />`.
 *
 * Offsets are measured from the safe area (see `safeArea`): `offset={{ top: 16 }}` puts the
 * toasts 16px below the notch on a phone and 16px below the top of the window elsewhere.
 */
const Toaster = ({
  theme = "system",
  safeArea = true,
  offset,
  mobileOffset,
  ...props
}: ToasterProps) => {
  return (
    <Sonner
      theme={theme}
      offset={safeArea ? withSafeArea(offset, "24px") : offset}
      mobileOffset={safeArea ? withSafeArea(mobileOffset, "16px") : mobileOffset}
      className="toaster group"
      icons={{
        success: <CheckCircle aria-hidden="true" data-toast-icon="success" />,
        info: <InfoCircle aria-hidden="true" data-toast-icon="info" />,
        warning: <TriangleExclamationErrorWarning aria-hidden="true" data-toast-icon="warning" />,
        error: <XCircle aria-hidden="true" data-toast-icon="error" />,
        loading: (
          <Spin
            aria-hidden="true"
            className="animate-spin motion-reduce:animate-none"
            data-toast-icon="loading"
          />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  );
};

export { toast, Toaster, type ToasterProps };
