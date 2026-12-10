import type { ReactNode } from "react";
import { AlertCircle, Refresh01 } from "@konvotech/sutlac-icons";

import { cn } from "../lib/utils.js";
import { Button } from "./button.js";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty.js";

/** A view that failed to load: what went wrong, and a Retry button when `retry` is given. */
function ErrorState({
  message,
  retry,
  title = "Couldn’t load this view",
  retryLabel = "Retry",
  className,
}: {
  message: ReactNode;
  retry?: () => void;
  title?: ReactNode;
  retryLabel?: ReactNode;
  className?: string;
}) {
  return (
    <Empty data-slot="error-state" className={cn("border", className)}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <AlertCircle />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{message}</EmptyDescription>
      </EmptyHeader>
      {retry ? (
        <EmptyContent>
          <Button variant="outline" onClick={retry}>
            <Refresh01 data-icon="inline-start" />
            {retryLabel}
          </Button>
        </EmptyContent>
      ) : null}
    </Empty>
  );
}

export { ErrorState };
