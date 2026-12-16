import * as React from "react";
import { type IconProps } from "@konvotech/sutlac-icons";
import { type BrandIconComponent } from "@konvotech/sutlac-icons/brands";
declare const HARNESS_ICONS: {
    "claude-code": BrandIconComponent<"claude-code">;
    opencode: BrandIconComponent<"opencode">;
    arf: BrandIconComponent<"arf">;
};
declare const VENDOR_ICONS: {
    anthropic: BrandIconComponent<"anthropic">;
    openai: BrandIconComponent<"openai">;
    google: BrandIconComponent<"gemini">;
    openrouter: BrandIconComponent<"openrouter">;
    ollama: BrandIconComponent<"ollama">;
    xai: BrandIconComponent<"xai">;
    deepseek: BrandIconComponent<"deepseek">;
    mistral: BrandIconComponent<"mistral">;
    meta: BrandIconComponent<"meta">;
    qwen: BrandIconComponent<"qwen">;
};
type HarnessId = keyof typeof HARNESS_ICONS;
type VendorId = keyof typeof VENDOR_ICONS;
declare const harnessIds: readonly HarnessId[];
declare const vendorIds: readonly VendorId[];
/**
 * The logo for a harness id or one of its aliases (`claude` for `claude-code`), or `null` when
 * there is none. Ids are case-insensitive.
 */
declare function getHarnessIcon(harness: string): BrandIconComponent | null;
/** The logo for a vendor id or one of its aliases, or `null`. Ids are case-insensitive. */
declare function getVendorIcon(vendor: string): BrandIconComponent | null;
/** Up to two initials: one per word (or camelCase part) for names with several, else one. */
declare function monogramInitials(name: string): string;
type BrandMonogramProps = Omit<IconProps, "ref" | "children"> & {
    /** The name to take the initials from, e.g. `"Gemini CLI"` → `GC`, `"cursor"` → `C`. */
    name: string;
};
/**
 * A neutral stand-in for a brand without a logo: its initials in a rounded square, sized like an
 * icon (`size`, default 24, or a `size-*` class).
 */
declare const BrandMonogram: React.ForwardRefExoticComponent<Omit<IconProps, "children" | "ref"> & {
    /** The name to take the initials from, e.g. `"Gemini CLI"` → `GC`, `"cursor"` → `C`. */
    name: string;
} & React.RefAttributes<SVGSVGElement>>;
type BrandMarkProps = Omit<IconProps, "ref" | "children"> & {
    /**
     * `true` (default): marks with a brand colour (Claude's spark, Gemini, …) keep it, the others
     * use `text-foreground`. `false`: every mark is drawn in `text-foreground`.
     */
    colored?: boolean;
    /**
     * The brand's name. It is the icon's accessible name (`role="img"` with `aria-label`), and the
     * monogram for unknown ids takes its initials from it (default: the id). Without a label the
     * icon is hidden from screen readers.
     */
    label?: string;
    /**
     * Hide the icon from screen readers even with a `label`: for an icon next to the name it
     * stands for, where the label only feeds the monogram.
     */
    decorative?: boolean;
};
type HarnessIconProps = BrandMarkProps & {
    /**
     * `"claude-code"` (or its alias `"claude"`), `"opencode"` or `"arf"`; other ids render a
     * monogram.
     */
    harness: HarnessId | (string & {});
};
/** The logo of an agent harness, in its brand colour or `text-foreground`. */
declare const HarnessIcon: React.ForwardRefExoticComponent<Omit<IconProps, "children" | "ref"> & {
    /**
     * `true` (default): marks with a brand colour (Claude's spark, Gemini, …) keep it, the others
     * use `text-foreground`. `false`: every mark is drawn in `text-foreground`.
     */
    colored?: boolean;
    /**
     * The brand's name. It is the icon's accessible name (`role="img"` with `aria-label`), and the
     * monogram for unknown ids takes its initials from it (default: the id). Without a label the
     * icon is hidden from screen readers.
     */
    label?: string;
    /**
     * Hide the icon from screen readers even with a `label`: for an icon next to the name it
     * stands for, where the label only feeds the monogram.
     */
    decorative?: boolean;
} & {
    /**
     * `"claude-code"` (or its alias `"claude"`), `"opencode"` or `"arf"`; other ids render a
     * monogram.
     */
    harness: HarnessId | (string & {});
} & React.RefAttributes<SVGSVGElement>>;
type VendorIconProps = BrandMarkProps & {
    /**
     * `"anthropic"`, `"openai"`, `"google"`, `"openrouter"`, `"ollama"`, `"xai"`, `"deepseek"`,
     * `"mistral"`, `"meta"` or `"qwen"` (also `"gemini"`, `"x-ai"`, `"meta-llama"` and
     * `"mistralai"`); other ids render a monogram.
     */
    vendor: VendorId | (string & {});
};
/** The logo of a model vendor, in its brand colour or `text-foreground`. */
declare const VendorIcon: React.ForwardRefExoticComponent<Omit<IconProps, "children" | "ref"> & {
    /**
     * `true` (default): marks with a brand colour (Claude's spark, Gemini, …) keep it, the others
     * use `text-foreground`. `false`: every mark is drawn in `text-foreground`.
     */
    colored?: boolean;
    /**
     * The brand's name. It is the icon's accessible name (`role="img"` with `aria-label`), and the
     * monogram for unknown ids takes its initials from it (default: the id). Without a label the
     * icon is hidden from screen readers.
     */
    label?: string;
    /**
     * Hide the icon from screen readers even with a `label`: for an icon next to the name it
     * stands for, where the label only feeds the monogram.
     */
    decorative?: boolean;
} & {
    /**
     * `"anthropic"`, `"openai"`, `"google"`, `"openrouter"`, `"ollama"`, `"xai"`, `"deepseek"`,
     * `"mistral"`, `"meta"` or `"qwen"` (also `"gemini"`, `"x-ai"`, `"meta-llama"` and
     * `"mistralai"`); other ids render a monogram.
     */
    vendor: VendorId | (string & {});
} & React.RefAttributes<SVGSVGElement>>;
export { BrandMonogram, HarnessIcon, VendorIcon, getHarnessIcon, getVendorIcon, harnessIds, monogramInitials, vendorIds, };
export type { BrandMonogramProps, HarnessIconProps, HarnessId, VendorIconProps, VendorId };
