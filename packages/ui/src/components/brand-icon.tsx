import * as React from "react";
import { Icon, type IconProps } from "@konvotech/sutlac-icons";
import {
  AnthropicIcon,
  ArfIcon,
  ClaudeCodeIcon,
  DeepSeekIcon,
  GeminiIcon,
  MetaIcon,
  MistralIcon,
  OllamaIcon,
  OpenAIIcon,
  OpencodeIcon,
  OpenRouterIcon,
  QwenIcon,
  XaiIcon,
  type BrandIconComponent,
} from "@konvotech/sutlac-icons/brands";
import { cn } from "../lib/utils.js";

const HARNESS_ICONS = {
  "claude-code": ClaudeCodeIcon,
  opencode: OpencodeIcon,
  arf: ArfIcon,
} satisfies Record<string, BrandIconComponent>;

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
} satisfies Record<string, BrandIconComponent>;

/** Other spellings of the harness ids: golem's server calls Claude Code `claude`. */
const HARNESS_ALIASES: Readonly<Record<string, HarnessId>> = {
  claude: "claude-code",
};

/**
 * Other spellings of the vendor ids, including OpenRouter's model id prefixes
 * (`x-ai/grok-4`, `meta-llama/llama-4-maverick`, `mistralai/…`).
 */
const VENDOR_ALIASES: Readonly<Record<string, VendorId>> = {
  gemini: "google",
  "x-ai": "xai",
  "meta-llama": "meta",
  mistralai: "mistral",
};

type HarnessId = keyof typeof HARNESS_ICONS;
type VendorId = keyof typeof VENDOR_ICONS;

const harnessIds = Object.keys(HARNESS_ICONS) as readonly HarnessId[];
const vendorIds = Object.keys(VENDOR_ICONS) as readonly VendorId[];

const normalize = (id: string) => id.trim().toLowerCase();

/**
 * The logo for a harness id or one of its aliases (`claude` for `claude-code`), or `null` when
 * there is none. Ids are case-insensitive.
 */
function getHarnessIcon(harness: string): BrandIconComponent | null {
  const normalized = normalize(harness);
  const id = Object.hasOwn(HARNESS_ALIASES, normalized) ? HARNESS_ALIASES[normalized]! : normalized;
  return Object.hasOwn(HARNESS_ICONS, id) ? HARNESS_ICONS[id as HarnessId] : null;
}

/** The logo for a vendor id or one of its aliases, or `null`. Ids are case-insensitive. */
function getVendorIcon(vendor: string): BrandIconComponent | null {
  const normalized = normalize(vendor);
  const id = Object.hasOwn(VENDOR_ALIASES, normalized) ? VENDOR_ALIASES[normalized]! : normalized;
  return Object.hasOwn(VENDOR_ICONS, id) ? VENDOR_ICONS[id as VendorId] : null;
}

/** Up to two initials: one per word (or camelCase part) for names with several, else one. */
function monogramInitials(name: string): string {
  const words = name
    .replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  const initials = words.length > 1 ? [words[0]!, words[1]!] : words;
  return (
    initials
      .map((word) => [...word][0]!)
      .join("")
      .toLocaleUpperCase() || "?"
  );
}

type BrandMonogramProps = Omit<IconProps, "ref" | "children"> & {
  /** The name to take the initials from, e.g. `"Gemini CLI"` → `GC`, `"cursor"` → `C`. */
  name: string;
};

/**
 * A neutral stand-in for a brand without a logo: its initials in a rounded square, sized like an
 * icon (`size`, default 24, or a `size-*` class).
 */
const BrandMonogram = React.forwardRef<SVGSVGElement, BrandMonogramProps>(
  ({ name, className, ...props }, ref) => {
    const initials = monogramInitials(name);
    return (
      <Icon
        ref={ref}
        data-slot="brand-monogram"
        className={cn("shrink-0 text-muted-foreground", className)}
        {...props}
        fill="none"
        stroke="none"
      >
        <rect
          x="0.5"
          y="0.5"
          width="23"
          height="23"
          rx="5.5"
          className="fill-muted stroke-border"
          strokeWidth="1"
        />
        <text
          x="12"
          y="12"
          fill="currentColor"
          fontFamily="inherit"
          fontSize={initials.length > 1 ? 10 : 13}
          fontWeight={600}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {initials}
        </text>
      </Icon>
    );
  },
);
BrandMonogram.displayName = "BrandMonogram";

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

function renderBrandMark(
  slot: string,
  id: string,
  BrandIcon: BrandIconComponent | null,
  { colored = true, label, decorative = false, className, ...rest }: BrandMarkProps,
  ref: React.ForwardedRef<SVGSVGElement>,
) {
  let props = rest;
  if (decorative) {
    // No name of any kind: Icon then hides the svg.
    const {
      title: _title,
      "aria-label": _label,
      "aria-labelledby": _by,
      role: _role,
      ...bare
    } = rest;
    props = { ...bare, "aria-hidden": true };
  } else if (label && !rest.title && !rest["aria-label"] && !rest["aria-labelledby"]) {
    props = { ...rest, "aria-label": label };
  }
  if (!BrandIcon) {
    return (
      <BrandMonogram
        ref={ref}
        name={label || id}
        data-brand-fallback={id}
        className={className}
        {...props}
      />
    );
  }
  const mono = !colored || BrandIcon.brandColor === null;
  return (
    <BrandIcon
      ref={ref}
      data-slot={slot}
      data-colored={mono ? "false" : "true"}
      mono={mono}
      className={cn("shrink-0", mono && "text-foreground", className)}
      {...props}
    />
  );
}

type HarnessIconProps = BrandMarkProps & {
  /**
   * `"claude-code"` (or its alias `"claude"`), `"opencode"` or `"arf"`; other ids render a
   * monogram.
   */
  harness: HarnessId | (string & {});
};

/** The logo of an agent harness, in its brand colour or `text-foreground`. */
const HarnessIcon = React.forwardRef<SVGSVGElement, HarnessIconProps>(
  ({ harness, ...props }, ref) =>
    renderBrandMark("harness-icon", harness, getHarnessIcon(harness), props, ref),
);
HarnessIcon.displayName = "HarnessIcon";

type VendorIconProps = BrandMarkProps & {
  /**
   * `"anthropic"`, `"openai"`, `"google"`, `"openrouter"`, `"ollama"`, `"xai"`, `"deepseek"`,
   * `"mistral"`, `"meta"` or `"qwen"` (also `"gemini"`, `"x-ai"`, `"meta-llama"` and
   * `"mistralai"`); other ids render a monogram.
   */
  vendor: VendorId | (string & {});
};

/** The logo of a model vendor, in its brand colour or `text-foreground`. */
const VendorIcon = React.forwardRef<SVGSVGElement, VendorIconProps>(({ vendor, ...props }, ref) =>
  renderBrandMark("vendor-icon", vendor, getVendorIcon(vendor), props, ref),
);
VendorIcon.displayName = "VendorIcon";

export {
  BrandMonogram,
  HarnessIcon,
  VendorIcon,
  getHarnessIcon,
  getVendorIcon,
  harnessIds,
  monogramInitials,
  vendorIds,
};
export type { BrandMonogramProps, HarnessIconProps, HarnessId, VendorIconProps, VendorId };
