import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "../lib/utils.js";
const PROGRESS_TONES = {
    default: "",
    success: "bg-success",
    warning: "bg-warning",
    destructive: "bg-destructive",
    muted: "bg-foreground/50",
};
function Progress({ className, children, value, tone = "default", trackClassName, indicatorClassName, ...props }) {
    return (_jsxs(ProgressPrimitive.Root, { value: value, "data-slot": "progress", "data-tone": tone, className: cn("flex flex-wrap gap-3", className), ...props, children: [children, _jsx(ProgressTrack, { className: trackClassName, children: _jsx(ProgressIndicator, { className: cn(PROGRESS_TONES[tone], indicatorClassName) }) })] }));
}
function ProgressTrack({ className, ...props }) {
    return (_jsx(ProgressPrimitive.Track, { className: cn("relative flex h-1.5 w-full items-center overflow-x-hidden rounded-full bg-muted", className), "data-slot": "progress-track", ...props }));
}
function ProgressIndicator({ className, ...props }) {
    return (_jsx(ProgressPrimitive.Indicator, { "data-slot": "progress-indicator", className: cn("h-full bg-primary transition-[width] motion-reduce:transition-none", className), ...props }));
}
function ProgressLabel({ className, ...props }) {
    return (_jsx(ProgressPrimitive.Label, { className: cn("text-sm font-medium", className), "data-slot": "progress-label", ...props }));
}
function ProgressValue({ className, ...props }) {
    return (_jsx(ProgressPrimitive.Value, { className: cn("ml-auto text-sm text-muted-foreground tabular-nums", className), "data-slot": "progress-value", ...props }));
}
export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };
