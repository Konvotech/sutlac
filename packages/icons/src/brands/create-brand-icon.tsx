import * as React from "react";
import { Icon, type IconNode, type IconProps } from "../icon.js";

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

export type BrandIconComponent<Id extends string = string> = React.ForwardRefExoticComponent<
  Omit<BrandIconProps, "ref"> & React.RefAttributes<SVGSVGElement>
> & {
  readonly id: Id;
  readonly label: string;
  readonly brandColor: string | null;
  readonly source: BrandIconSource;
};

const DEFINITION_ELEMENTS = new Set(["defs", "linearGradient", "radialGradient", "stop"]);

function toMonoNodes(nodes: readonly IconNode[]): IconNode[] {
  return nodes
    .filter(([tag]) => !DEFINITION_ELEMENTS.has(tag))
    .map(([tag, attributes, children]) => {
      const mono =
        "fill" in attributes && attributes.fill !== "none"
          ? { ...attributes, fill: "currentColor" }
          : attributes;
      return children ? [tag, mono, toMonoNodes(children)] : [tag, mono];
    });
}

const LOCAL_REFERENCE = /url\(#([^)]+)\)/g;

function renderNode(node: IconNode, key: string, prefix: string): React.ReactElement {
  const [tag, attributes, children] = node;
  const props: Record<string, string | number> = { key };
  for (const [name, value] of Object.entries(attributes)) {
    props[name] =
      name === "id"
        ? `${prefix}-${value}`
        : typeof value === "string"
          ? value.replace(LOCAL_REFERENCE, (_, id: string) => `url(#${prefix}-${id})`)
          : value;
  }
  return React.createElement(
    tag,
    props,
    children?.map((child, index) => renderNode(child, `${key}-${index}`, prefix)),
  );
}

function createBrandIcon<const Id extends string>(
  definition: BrandIconDefinition<Id>,
): BrandIconComponent<Id> {
  const { name, id, label, brandColor, viewBox, source, nodes } = definition;
  const monoNodes = definition.monoNodes ?? toMonoNodes(nodes);
  const hasReferences = JSON.stringify(nodes).includes("url(#");

  const Component = React.forwardRef<SVGSVGElement, BrandIconProps>(
    ({ mono = false, ...props }, ref) => {
      const reactId = React.useId();
      const prefix = hasReferences
        ? `sutlac-${id}-${reactId.replace(/[^\w-]/g, "")}`
        : `sutlac-${id}`;
      const artwork = mono ? monoNodes : nodes;
      return (
        <Icon
          ref={ref}
          viewBox={viewBox}
          data-brand-icon={id}
          data-mono={mono ? "" : undefined}
          {...props}
          stroke="none"
        >
          {artwork.map((node, index) => renderNode(node, `${id}-${index}`, prefix))}
        </Icon>
      );
    },
  );
  Component.displayName = name;

  return Object.assign(Component, { id, label, brandColor, source });
}

export { createBrandIcon };
