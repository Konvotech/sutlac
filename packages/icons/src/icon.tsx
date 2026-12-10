import * as React from "react";

export type IconNode = readonly [
  tag: string,
  attributes: Readonly<Record<string, string | number>>,
  children?: readonly IconNode[],
];

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  absoluteStrokeWidth?: boolean;
  size?: number | string;
  title?: string;
}

export type IconComponent = React.ForwardRefExoticComponent<
  Omit<IconProps, "ref"> & React.RefAttributes<SVGSVGElement>
>;

function renderNode(node: IconNode, key: string): React.ReactElement {
  const [tag, attributes, children] = node;
  return React.createElement(
    tag,
    { ...attributes, key },
    children?.map((child, index) => renderNode(child, `${key}-${index}`)),
  );
}

const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  (
    {
      absoluteStrokeWidth = false,
      children,
      color = "currentColor",
      height,
      size = 24,
      strokeWidth = 2,
      title,
      width,
      "aria-hidden": ariaHidden,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      focusable,
      role,
      ...props
    },
    ref,
  ) => {
    const semantic = Boolean(title || ariaLabel || ariaLabelledBy);
    const computedStrokeWidth =
      absoluteStrokeWidth && typeof size === "number" && typeof strokeWidth === "number"
        ? (strokeWidth * 24) / size
        : strokeWidth;

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={width ?? size}
        height={height ?? size}
        viewBox="0 0 24 24"
        fill="none"
        color={color}
        stroke={color}
        strokeWidth={computedStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={ariaHidden ?? (semantic ? undefined : true)}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        focusable={focusable ?? false}
        role={role ?? (semantic ? "img" : undefined)}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {children}
      </svg>
    );
  },
);

Icon.displayName = "Icon";

function createIcon(
  displayName: string,
  iconNode: readonly IconNode[],
  viewBox = "0 0 24 24",
): IconComponent {
  const Component = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => (
    <Icon ref={ref} viewBox={viewBox} {...props}>
      {iconNode.map((node, index) => renderNode(node, `${displayName}-${index}`))}
    </Icon>
  ));

  Component.displayName = displayName;
  return Component;
}

export { Icon, createIcon };
