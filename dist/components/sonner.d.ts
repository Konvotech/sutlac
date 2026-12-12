import { toast, type ToasterProps as SonnerToasterProps } from "sonner";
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
declare const Toaster: ({ theme, safeArea, offset, mobileOffset, ...props }: ToasterProps) => import("react").JSX.Element;
export { toast, Toaster, type ToasterProps };
