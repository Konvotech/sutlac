import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Icon } from "@konvotech/sutlac-icons";
import { AnthropicIcon, ArfIcon, ClaudeCodeIcon, DeepSeekIcon, GeminiIcon, MetaIcon, MistralIcon, OllamaIcon, OpenAIIcon, OpencodeIcon, OpenRouterIcon, QwenIcon, XaiIcon, } from "@konvotech/sutlac-icons/brands";
import { cn } from "../lib/utils.js";
const HARNESS_ICONS = {
    "claude-code": ClaudeCodeIcon,
    opencode: OpencodeIcon,
    arf: ArfIcon,
};
const VENDOR_ICONS = {
    anthropic: AnthropicIcon,
    openai: OpenAIIcon,
    google: GeminiIcon,
    openrouter: OpenRouterIcon,
    ollama: OllamaIcon,
    xai: XaiIcon,
    deepseek: DeepSeekIcon,
    mistral: MistralIcon,
    meta: MetaIcon,
    qwen: QwenIcon,
};
/** Other spellings of the harness ids: golem's server calls Claude Code `claude`. */
const HARNESS_ALIASES = {
    claude: "claude-code",
};
/**
 * Other spellings of the vendor ids, including OpenRouter's model id prefixes
 * (`x-ai/grok-4`, `meta-llama/llama-4-maverick`, `mistralai/…`).
 */
const VENDOR_ALIASES = {
    gemini: "google",
    "x-ai": "xai",
    "meta-llama": "meta",
    mistralai: "mistral",
};
const harnessIds = Object.keys(HARNESS_ICONS);
const vendorIds = Object.keys(VENDOR_ICONS);
const normalize = (id) => id.trim().toLowerCase();
/**
 * The logo for a harness id or one of its aliases (`claude` for `claude-code`), or `null` when
 * there is none. Ids are case-insensitive.
 */
function getHarnessIcon(harness) {
    const normalized = normalize(harness);
    const id = Object.hasOwn(HARNESS_ALIASES, normalized) ? HARNESS_ALIASES[normalized] : normalized;
    return Object.hasOwn(HARNESS_ICONS, id) ? HARNESS_ICONS[id] : null;
}
/** The logo for a vendor id or one of its aliases, or `null`. Ids are case-insensitive. */
function getVendorIcon(vendor) {
    const normalized = normalize(vendor);
    const id = Object.hasOwn(VENDOR_ALIASES, normalized) ? VENDOR_ALIASES[normalized] : normalized;
    return Object.hasOwn(VENDOR_ICONS, id) ? VENDOR_ICONS[id] : null;
}
/** Up to two initials: one per word (or camelCase part) for names with several, else one. */
function monogramInitials(name) {
    const words = name
        .replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2")
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean);
    const initials = words.length > 1 ? [words[0], words[1]] : words;
    return (initials
        .map((word) => [...word][0])
        .join("")
        .toLocaleUpperCase() || "?");
}
/**
 * A neutral stand-in for a brand without a logo: its initials in a rounded square, sized like an
 * icon (`size`, default 24, or a `size-*` class).
 */
const BrandMonogram = React.forwardRef(({ name, className, ...props }, ref) => {
    const initials = monogramInitials(name);
    return (_jsxs(Icon, { ref: ref, "data-slot": "brand-monogram", className: cn("shrink-0 text-muted-foreground", className), ...props, fill: "none", stroke: "none", children: [_jsx("rect", { x: "0.5", y: "0.5", width: "23", height: "23", rx: "5.5", className: "fill-muted stroke-border", strokeWidth: "1" }), _jsx("text", { x: "12", y: "12", fill: "currentColor", fontFamily: "inherit", fontSize: initials.length > 1 ? 10 : 13, fontWeight: 600, textAnchor: "middle", dominantBaseline: "central", children: initials })] }));
});
BrandMonogram.displayName = "BrandMonogram";
function renderBrandMark(slot, id, BrandIcon, { colored = true, label, decorative = false, className, ...rest }, ref) {
    let props = rest;
    if (decorative) {
        // No name of any kind: Icon then hides the svg.
        const { title: _title, "aria-label": _label, "aria-labelledby": _by, role: _role, ...bare } = rest;
        props = { ...bare, "aria-hidden": true };
    }
    else if (label && !rest.title && !rest["aria-label"] && !rest["aria-labelledby"]) {
        props = { ...rest, "aria-label": label };
    }
    if (!BrandIcon) {
        return (_jsx(BrandMonogram, { ref: ref, name: label || id, "data-brand-fallback": id, className: className, ...props }));
    }
    const mono = !colored || BrandIcon.brandColor === null;
    return (_jsx(BrandIcon, { ref: ref, "data-slot": slot, "data-colored": mono ? "false" : "true", mono: mono, className: cn("shrink-0", mono && "text-foreground", className), ...props }));
}
/** The logo of an agent harness, in its brand colour or `text-foreground`. */
const HarnessIcon = React.forwardRef(({ harness, ...props }, ref) => renderBrandMark("harness-icon", harness, getHarnessIcon(harness), props, ref));
HarnessIcon.displayName = "HarnessIcon";
/** The logo of a model vendor, in its brand colour or `text-foreground`. */
const VendorIcon = React.forwardRef(({ vendor, ...props }, ref) => renderBrandMark("vendor-icon", vendor, getVendorIcon(vendor), props, ref));
VendorIcon.displayName = "VendorIcon";
export { BrandMonogram, HarnessIcon, VendorIcon, getHarnessIcon, getVendorIcon, harnessIds, monogramInitials, vendorIds, };
