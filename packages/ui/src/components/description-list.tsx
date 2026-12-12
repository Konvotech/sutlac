import * as React from "react";

import { cn } from "../lib/utils.js";

/**
 * Labelled facts: a `<dl>` of term and details pairs (a run's branch, its cost, who started
 * it). `row` (default) puts the details at the end of the term's line; `stacked` puts them
 * under it. `variant="card"` draws the list as a card with a rule between the rows.
 */
function DescriptionList({
  className,
  variant = "default",
  layout = "row",
  ...props
}: React.ComponentProps<"dl"> & {
  variant?: "default" | "card";
  layout?: "row" | "stacked";
}) {
  return (
    <dl
      data-slot="description-list"
      data-variant={variant}
      data-layout={layout}
      className={cn(
        "group/description-list m-0 flex min-w-0 flex-col text-sm data-[variant=card]:divide-y data-[variant=card]:overflow-hidden data-[variant=card]:rounded-xl data-[variant=card]:bg-card data-[variant=card]:ring-1 data-[variant=card]:ring-foreground/10 data-[variant=default]:data-[layout=row]:gap-1.5 data-[variant=default]:data-[layout=stacked]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

/** One term with its details. */
function DescriptionItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="description-item"
      className={cn(
        "flex min-w-0 gap-x-4 gap-y-0.5 group-data-[layout=row]/description-list:items-baseline group-data-[layout=row]/description-list:justify-between group-data-[layout=stacked]/description-list:flex-col group-data-[variant=card]/description-list:px-4 group-data-[variant=card]/description-list:py-2 group-data-[variant=card]/description-list:group-data-[layout=row]/description-list:min-h-11 group-data-[variant=card]/description-list:group-data-[layout=row]/description-list:items-center",
        className,
      )}
      {...props}
    />
  );
}

function DescriptionTerm({ className, ...props }: React.ComponentProps<"dt">) {
  return (
    <dt
      data-slot="description-term"
      className={cn(
        "shrink-0 text-muted-foreground group-data-[layout=stacked]/description-list:text-xs",
        className,
      )}
      {...props}
    />
  );
}

function DescriptionDetails({ className, ...props }: React.ComponentProps<"dd">) {
  return (
    <dd
      data-slot="description-details"
      className={cn(
        "m-0 flex min-w-0 flex-wrap items-center gap-1.5 group-data-[layout=row]/description-list:justify-end group-data-[layout=row]/description-list:text-right",
        className,
      )}
      {...props}
    />
  );
}

/** A quieter note next to the details: a unit, a share, "of 200k". */
function DescriptionHint({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="description-hint"
      className={cn("font-normal text-muted-foreground", className)}
      {...props}
    />
  );
}

export { DescriptionDetails, DescriptionHint, DescriptionItem, DescriptionList, DescriptionTerm };
