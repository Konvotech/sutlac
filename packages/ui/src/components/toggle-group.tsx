"use client";

import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils.js";
import { toggleVariants } from "./toggle.js";

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
});

type ToggleGroupLook = VariantProps<typeof toggleVariants> & {
  spacing?: number;
  orientation?: "horizontal" | "vertical";
};

/** Base UI's API: `value` is the array of pressed values. */
type ToggleGroupMultipleProps<Value extends string> = ToggleGroupPrimitive.Props<Value> &
  ToggleGroupLook & { type?: "multiple" | undefined };

/**
 * `type="single"`: exactly one item is pressed, like a segmented control. `value` is that item's
 * value, not an array; pressing the pressed item again keeps it. `null` (or leaving both `value`
 * and `defaultValue` out) starts with none pressed, until the first choice.
 */
type ToggleGroupSingleProps<Value extends string> = Omit<
  ToggleGroupPrimitive.Props<Value>,
  "value" | "defaultValue" | "onValueChange" | "multiple"
> &
  ToggleGroupLook & {
    type: "single";
    value?: Value | null | undefined;
    defaultValue?: Value | null | undefined;
    onValueChange?: (
      value: Value,
      eventDetails: Parameters<NonNullable<ToggleGroupPrimitive.Props<Value>["onValueChange"]>>[1],
    ) => void;
  };

type ToggleGroupProps<Value extends string = string> =
  | ToggleGroupMultipleProps<Value>
  | ToggleGroupSingleProps<Value>;

function ToggleGroup<Value extends string = string>(props: ToggleGroupProps<Value>) {
  if (props.type === "single") return <ToggleGroupSingle {...props} />;
  const { type: _type, ...rest } = props;
  return <ToggleGroupRoot {...rest} />;
}

function ToggleGroupSingle<Value extends string>({
  type: _type,
  value: valueProp,
  defaultValue,
  onValueChange,
  ...props
}: ToggleGroupSingleProps<Value>) {
  const [inner, setInner] = React.useState<Value | null>(defaultValue ?? null);
  const value = valueProp === undefined ? inner : valueProp;
  const pressed = React.useMemo(() => (value == null ? [] : [value]), [value]);
  return (
    <ToggleGroupRoot<Value>
      {...props}
      multiple={false}
      value={pressed}
      onValueChange={(next, details) => {
        const chosen = next[0];
        // Pressing the pressed item would leave none: one always stays on.
        if (chosen === undefined || chosen === value) return;
        setInner(chosen);
        onValueChange?.(chosen, details);
      }}
    />
  );
}

function ToggleGroupRoot<Value extends string>({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  children,
  ...props
}: ToggleGroupPrimitive.Props<Value> & ToggleGroupLook) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-md data-[spacing=0]:data-[variant=outline]:shadow-xs data-vertical:flex-col data-vertical:items-stretch",
        className,
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing, orientation }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

function ToggleGroupItem<Value extends string = string>({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props<Value> & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext);

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 group-data-[spacing=0]/toggle-group:shadow-none focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-md group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-md group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-md group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-md data-[state=on]:bg-toggle-active group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
}

export { ToggleGroup, ToggleGroupItem };
export type { ToggleGroupProps };
