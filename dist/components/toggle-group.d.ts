import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "class-variance-authority";
import { toggleVariants } from "./toggle.js";
type ToggleGroupLook = VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
};
/** Base UI's API: `value` is the array of pressed values. */
type ToggleGroupMultipleProps<Value extends string> = ToggleGroupPrimitive.Props<Value> & ToggleGroupLook & {
    type?: "multiple" | undefined;
};
/**
 * `type="single"`: exactly one item is pressed, like a segmented control. `value` is that item's
 * value, not an array; pressing the pressed item again keeps it. `null` (or leaving both `value`
 * and `defaultValue` out) starts with none pressed, until the first choice.
 */
type ToggleGroupSingleProps<Value extends string> = Omit<ToggleGroupPrimitive.Props<Value>, "value" | "defaultValue" | "onValueChange" | "multiple"> & ToggleGroupLook & {
    type: "single";
    value?: Value | null | undefined;
    defaultValue?: Value | null | undefined;
    onValueChange?: (value: Value, eventDetails: Parameters<NonNullable<ToggleGroupPrimitive.Props<Value>["onValueChange"]>>[1]) => void;
};
type ToggleGroupProps<Value extends string = string> = ToggleGroupMultipleProps<Value> | ToggleGroupSingleProps<Value>;
declare function ToggleGroup<Value extends string = string>(props: ToggleGroupProps<Value>): React.JSX.Element;
declare function ToggleGroupItem<Value extends string = string>({ className, children, variant, size, ...props }: TogglePrimitive.Props<Value> & VariantProps<typeof toggleVariants>): React.JSX.Element;
export { ToggleGroup, ToggleGroupItem };
export type { ToggleGroupProps };
