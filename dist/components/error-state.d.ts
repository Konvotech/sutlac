import type { ReactNode } from "react";
/** A view that failed to load: what went wrong, and a Retry button when `retry` is given. */
declare function ErrorState({ message, retry, title, retryLabel, className, }: {
    message: ReactNode;
    retry?: () => void;
    title?: ReactNode;
    retryLabel?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export { ErrorState };
