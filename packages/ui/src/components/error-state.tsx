"use client";

import type { ReactNode } from "react";
import { AlertCircle, Refresh01 } from "@konvotech/sutlac-icons";

import { useStrings } from "../lib/strings.js";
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
  title,
  retryLabel,
  bordered = true,
  size = "default",
  className,
}: {
  message: ReactNode;
  retry?: () => void;
  title?: ReactNode;
  retryLabel?: ReactNode;
  /** `false` drops the border, for an error inside a panel or card that has its own frame. */
  bordered?: boolean;
  /** `sm` is the compact version (see `Empty`), with a small Retry button. */
  size?: "default" | "sm";
  className?: string;
}) {
  const strings = useStrings();
  return (
    <Empty data-slot="error-state" size={size} className={cn(bordered && "border", className)}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <AlertCircle />
        </EmptyMedia>
        <EmptyTitle>{title ?? strings.errorTitle}</EmptyTitle>
        <EmptyDescription>{message}</EmptyDescription>
      </EmptyHeader>
      {retry ? (
        <EmptyContent>
          <Button variant="outline" size={size === "sm" ? "sm" : "default"} onClick={retry}>
            <Refresh01 data-icon="inline-start" />
            {retryLabel ?? strings.retry}
          </Button>
        </EmptyContent>
      ) : null}
    </Empty>
  );
}

export { ErrorState };
