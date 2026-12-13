import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Icon } from "../icon.js";
const DEFINITION_ELEMENTS = new Set(["defs", "linearGradient", "radialGradient", "stop"]);
function toMonoNodes(nodes) {
    return nodes
        .filter(([tag]) => !DEFINITION_ELEMENTS.has(tag))
        .map(([tag, attributes, children]) => {
        const mono = "fill" in attributes && attributes.fill !== "none"
            ? { ...attributes, fill: "currentColor" }
            : attributes;
        return children ? [tag, mono, toMonoNodes(children)] : [tag, mono];
    });
}
const LOCAL_REFERENCE = /url\(#([^)]+)\)/g;
function renderNode(node, key, prefix) {
    const [tag, attributes, children] = node;
    const props = { key };
    for (const [name, value] of Object.entries(attributes)) {
        props[name] =
            name === "id"
                ? `${prefix}-${value}`
                : typeof value === "string"
                    ? value.replace(LOCAL_REFERENCE, (_, id) => `url(#${prefix}-${id})`)
                    : value;
    }
    return React.createElement(tag, props, children?.map((child, index) => renderNode(child, `${key}-${index}`, prefix)));
}
function createBrandIcon(definition) {
    const { name, id, label, brandColor, viewBox, source, nodes } = definition;
    const monoNodes = definition.monoNodes ?? toMonoNodes(nodes);
    const hasReferences = JSON.stringify(nodes).includes("url(#");
    const Component = React.forwardRef(({ mono = false, ...props }, ref) => {
        const reactId = React.useId();
        const prefix = hasReferences
            ? `sutlac-${id}-${reactId.replace(/[^\w-]/g, "")}`
            : `sutlac-${id}`;
        const artwork = mono ? monoNodes : nodes;
        return (_jsx(Icon, { ref: ref, viewBox: viewBox, "data-brand-icon": id, "data-mono": mono ? "" : undefined, ...props, stroke: "none", children: artwork.map((node, index) => renderNode(node, `${id}-${index}`, prefix)) }));
    });
    Component.displayName = name;
    return Object.assign(Component, { id, label, brandColor, source });
}
export { createBrandIcon };
