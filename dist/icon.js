import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
function renderNode(node, key) {
    const [tag, attributes, children] = node;
    return React.createElement(tag, { ...attributes, key }, children?.map((child, index) => renderNode(child, `${key}-${index}`)));
}
const Icon = React.forwardRef(({ absoluteStrokeWidth = false, children, color = "currentColor", height, size = 24, strokeWidth = 2, title, width, "aria-hidden": ariaHidden, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, focusable, role, ...props }, ref) => {
    const semantic = Boolean(title || ariaLabel || ariaLabelledBy);
    const computedStrokeWidth = absoluteStrokeWidth && typeof size === "number" && typeof strokeWidth === "number"
        ? (strokeWidth * 24) / size
        : strokeWidth;
    return (_jsxs("svg", { ref: ref, xmlns: "http://www.w3.org/2000/svg", width: width ?? size, height: height ?? size, viewBox: "0 0 24 24", fill: "none", color: color, stroke: color, strokeWidth: computedStrokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": ariaHidden ?? (semantic ? undefined : true), "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, focusable: focusable ?? false, role: role ?? (semantic ? "img" : undefined), ...props, children: [title ? _jsx("title", { children: title }) : null, children] }));
});
Icon.displayName = "Icon";
function createIcon(displayName, iconNode, viewBox = "0 0 24 24") {
    const Component = React.forwardRef((props, ref) => (_jsx(Icon, { ref: ref, viewBox: viewBox, ...props, children: iconNode.map((node, index) => renderNode(node, `${displayName}-${index}`)) })));
    Component.displayName = displayName;
    return Component;
}
export { Icon, createIcon };
