import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
declare const PROGRESS_TONES: {
    readonly default: "";
    readonly success: "bg-success";
    readonly warning: "bg-warning";
    readonly destructive: "bg-destructive";
    readonly muted: "bg-foreground/50";
};
declare function Progress({ className, children, value, tone, trackClassName, indicatorClassName, ...props }: ProgressPrimitive.Root.Props & {
    /** The bar's colour: `default` (primary), `success`, `warning`, `destructive` or `muted`. */
    tone?: keyof typeof PROGRESS_TONES;
    /** Classes for the track (its height, background, order among the label and value). */
    trackClassName?: string;
    /** Classes for the bar itself, e.g. another colour: `indicatorClassName="bg-chart-1"`. */
    indicatorClassName?: string;
}): import("react").JSX.Element;
declare function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props): import("react").JSX.Element;
declare function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props): import("react").JSX.Element;
declare function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props): import("react").JSX.Element;
declare function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props): import("react").JSX.Element;
export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };
