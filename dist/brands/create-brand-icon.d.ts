import * as React from "react";
import { type IconNode, type IconProps } from "../icon.js";
/** Where a brand icon's artwork comes from. `license` is an SPDX identifier (or a LicenseRef). */
export interface BrandIconSource {
    readonly project: string;
    readonly url: string;
    readonly license: string;
}
export interface BrandIconDefinition<Id extends string = string> {
    /** Export name and `displayName`, e.g. `"ClaudeCodeIcon"`. */
    readonly name: string;
    /** Stable kebab-case id, e.g. `"claude-code"`. */
    readonly id: Id;
    /** The brand's name, for labels and titles, e.g. `"Claude Code"`. */
    readonly label: string;
    /**
     * The colour the mark is drawn in, or `null` for marks without a distinctive colour, which
     * use `currentColor` (black in light theme and white in dark theme when the text colour is
     * the theme's foreground).
     */
    readonly brandColor: string | null;
    readonly viewBox: string;
    readonly source: BrandIconSource;
    /**
     * The artwork. Gradients and other referenced elements use short ids (`id: "a"`,
     * `fill: "url(#a)"`); they are made unique per rendered icon.
     */
    readonly nodes: readonly IconNode[];
    /**
     * The single-colour version for `mono`, when the brand has one. Without it, `mono` renders
     * `nodes` with every fill replaced by `currentColor`.
     */
    readonly monoNodes?: readonly IconNode[];
}
export interface BrandIconProps extends IconProps {
    /** Draw the mark in `currentColor` instead of its brand colours. */
    mono?: boolean;
}
export type BrandIconComponent<Id extends string = string> = React.ForwardRefExoticComponent<Omit<BrandIconProps, "ref"> & React.RefAttributes<SVGSVGElement>> & {
    readonly id: Id;
    readonly label: string;
    readonly brandColor: string | null;
    readonly source: BrandIconSource;
};
declare function createBrandIcon<const Id extends string>(definition: BrandIconDefinition<Id>): BrandIconComponent<Id>;
export { createBrandIcon };
