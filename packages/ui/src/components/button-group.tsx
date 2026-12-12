import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils.js";

import { Separator } from "./separator.js";

const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "*:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-md! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
        vertical:
          "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-md! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
      },
      /** `pill` rounds the group's outer ends fully; the inner corners stay square. */
      shape: {
        default: "",
        pill: "",
      },
    },
    compoundVariants: [
      {
        orientation: "horizontal",
        shape: "pill",
        className:
          "*:data-slot:rounded-l-full [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-full!",
      },
      {
        orientation: "vertical",
        shape: "pill",
        className:
          "*:data-slot:rounded-t-2xl [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-2xl!",
      },
    ],
    defaultVariants: {
      orientation: "horizontal",
      shape: "default",
    },
  },
);

function ButtonGroup({
  className,
  orientation,
  shape,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      data-shape={shape ?? "default"}
      className={cn(buttonGroupVariants({ orientation, shape }), className)}
      {...props}
    />
  );
}

const buttonGroupTextVariants = cva(
  "flex items-center gap-2 rounded-md border px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-muted shadow-xs",
        // No border, fill or shadow of its own: a label or a mark next to ghost buttons.
        ghost: "border-transparent bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function ButtonGroupText({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof buttonGroupTextVariants>) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(buttonGroupTextVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "button-group-text",
      variant,
    },
  });
}

const buttonGroupSeparatorVariants = cva(
  "relative self-stretch data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
  {
    variants: {
      variant: {
        default: "bg-input",
        // Between two filled (`default`) buttons, a split button: a line in the buttons' own
        // colour, so the two read as one control and not as two with a gap.
        primary:
          "bg-[color-mix(in_oklch,var(--primary),var(--primary-foreground)_25%)] data-horizontal:mx-0 data-vertical:my-0",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  variant = "default",
  ...props
}: React.ComponentProps<typeof Separator> & VariantProps<typeof buttonGroupSeparatorVariants>) {
  return (
    <Separator
      data-slot="button-group-separator"
      data-variant={variant}
      orientation={orientation}
      className={cn(buttonGroupSeparatorVariants({ variant }), className)}
      {...props}
    />
  );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
