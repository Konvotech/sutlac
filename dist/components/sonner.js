import { jsx as _jsx } from "react/jsx-runtime";
import { toast, Toaster as Sonner } from "sonner";
import { CheckContained as CheckCircle, InformationCircleContained as InfoCircle, Loader01 as Spin, AlertTriangle as TriangleExclamationErrorWarning, XCircleContained as XCircle, } from "@konvotech/sutlac-icons";
const SIDES = ["top", "right", "bottom", "left"];
/**
 * Adds the safe-area inset of each side to an `offset` / `mobileOffset` value, filling in
 * sonner's own defaults (24px, and 16px on narrow screens) for the sides it does not set.
 */
function withSafeArea(offset, fallback) {
    const sides = {};
    for (const side of SIDES) {
        const value = typeof offset === "object" && offset !== null ? offset[side] : offset;
        const base = value === undefined ? fallback : typeof value === "number" ? `${value}px` : value;
        sides[side] = `calc(env(safe-area-inset-${side}, 0px) + ${base})`;
    }
    return sides;
}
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
const Toaster = ({ theme = "system", safeArea = true, offset, mobileOffset, ...props }) => {
    return (_jsx(Sonner, { theme: theme, offset: safeArea ? withSafeArea(offset, "24px") : offset, mobileOffset: safeArea ? withSafeArea(mobileOffset, "16px") : mobileOffset, className: "toaster group", icons: {
            success: _jsx(CheckCircle, { "aria-hidden": "true", "data-toast-icon": "success" }),
            info: _jsx(InfoCircle, { "aria-hidden": "true", "data-toast-icon": "info" }),
            warning: _jsx(TriangleExclamationErrorWarning, { "aria-hidden": "true", "data-toast-icon": "warning" }),
            error: _jsx(XCircle, { "aria-hidden": "true", "data-toast-icon": "error" }),
            loading: (_jsx(Spin, { "aria-hidden": "true", className: "animate-spin motion-reduce:animate-none", "data-toast-icon": "loading" })),
        }, style: {
            "--normal-bg": "var(--popover)",
            "--normal-text": "var(--popover-foreground)",
            "--normal-border": "var(--border)",
            "--border-radius": "var(--radius)",
        }, toastOptions: {
            classNames: {
                toast: "cn-toast",
            },
        }, ...props }));
};
export { toast, Toaster };
