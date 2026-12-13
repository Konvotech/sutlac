import * as React from "react";
export type IconNode = readonly [
    tag: string,
    attributes: Readonly<Record<string, string | number>>,
    children?: readonly IconNode[]
];
export interface IconProps extends React.SVGProps<SVGSVGElement> {
    absoluteStrokeWidth?: boolean;
    size?: number | string;
    title?: string;
}
export type IconComponent = React.ForwardRefExoticComponent<Omit<IconProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
declare const Icon: React.ForwardRefExoticComponent<Omit<IconProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
declare function createIcon(displayName: string, iconNode: readonly IconNode[], viewBox?: string): IconComponent;
export { Icon, createIcon };
