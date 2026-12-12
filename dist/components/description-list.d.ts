import * as React from "react";
/**
 * Labelled facts: a `<dl>` of term and details pairs (a run's branch, its cost, who started
 * it). `row` (default) puts the details at the end of the term's line; `stacked` puts them
 * under it. `variant="card"` draws the list as a card with a rule between the rows.
 */
declare function DescriptionList({ className, variant, layout, ...props }: React.ComponentProps<"dl"> & {
    variant?: "default" | "card";
    layout?: "row" | "stacked";
}): React.JSX.Element;
/** One term with its details. */
declare function DescriptionItem({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DescriptionTerm({ className, ...props }: React.ComponentProps<"dt">): React.JSX.Element;
declare function DescriptionDetails({ className, ...props }: React.ComponentProps<"dd">): React.JSX.Element;
/** A quieter note next to the details: a unit, a share, "of 200k". */
declare function DescriptionHint({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { DescriptionDetails, DescriptionHint, DescriptionItem, DescriptionList, DescriptionTerm };
