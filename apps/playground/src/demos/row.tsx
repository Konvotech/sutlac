import * as React from "react";
import { cn } from "@konvotech/sutlac/utils";

export function Row({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap items-center gap-3", className)} {...props} />;
}
