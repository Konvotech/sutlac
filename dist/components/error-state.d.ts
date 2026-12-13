import type { ReactNode } from "react";
/** A view that failed to load: what went wrong, and a Retry button when `retry` is given. */
declare function ErrorState({ message, retry, title, retryLabel, bordered, size, className, }: {
    message: ReactNode;
    retry?: () => void;
    title?: ReactNode;
    retryLabel?: ReactNode;
    /** `false` drops the border, for an error inside a panel or card that has its own frame. */
    bordered?: boolean;
    /** `sm` is the compact version (see `Empty`), with a small Retry button. */
    size?: "default" | "sm";
    className?: string;
}): import("react").JSX.Element;
export { ErrorState };
