import { jsx as _jsx } from "react/jsx-runtime";
import { toast, Toaster as Sonner } from "sonner";
import { CheckContained as CheckCircle, InformationCircleContained as InfoCircle, Loader01 as Spin, AlertTriangle as TriangleExclamationErrorWarning, XCircleContained as XCircle, } from "@konvotech/sutlac-icons";
/**
 * The app-wide toast outlet.
 *
 * Unlike the shadcn default, this does not read the theme from `next-themes`: pass `theme`
 * ("light", "dark" or "system", the default) from whatever theme state the app keeps. With
 * next-themes that is `<Toaster theme={useTheme().theme as ToasterProps["theme"]} />`.
 */
const Toaster = ({ theme = "system", ...props }) => {
    return (_jsx(Sonner, { theme: theme, className: "toaster group", icons: {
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
