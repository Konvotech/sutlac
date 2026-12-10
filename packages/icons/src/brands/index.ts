// Brand logos for agent harnesses and model vendors: a separate set from the Stratis icons, with
// its own sources and licences (see brands/SOURCES.md). Import from
// `@konvotech/sutlac-icons/brands` or `@konvotech/sutlac-icons/brands/<id>`.
import { AnthropicIcon } from "./anthropic.js";
import { ArfIcon } from "./arf.js";
import { ClaudeCodeIcon } from "./claude-code.js";
import { DeepSeekIcon } from "./deepseek.js";
import { GeminiIcon } from "./gemini.js";
import { MetaIcon } from "./meta.js";
import { MistralIcon } from "./mistral.js";
import { OllamaIcon } from "./ollama.js";
import { OpenAIIcon } from "./openai.js";
import { OpencodeIcon } from "./opencode.js";
import { OpenRouterIcon } from "./openrouter.js";
import { QwenIcon } from "./qwen.js";
import { XaiIcon } from "./xai.js";

export { createBrandIcon } from "./create-brand-icon.js";
export type {
  BrandIconComponent,
  BrandIconDefinition,
  BrandIconProps,
  BrandIconSource,
} from "./create-brand-icon.js";
export {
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
};

/** Agent harness logos. */
export const harnessBrandIcons = [ClaudeCodeIcon, OpencodeIcon, ArfIcon] as const;

/** Model vendor logos. */
export const vendorBrandIcons = [
  AnthropicIcon,
  OpenAIIcon,
  GeminiIcon,
  OpenRouterIcon,
  OllamaIcon,
  XaiIcon,
  DeepSeekIcon,
  MistralIcon,
  MetaIcon,
  QwenIcon,
] as const;

/** Every brand icon, harnesses first. */
export const brandIcons = [...harnessBrandIcons, ...vendorBrandIcons] as const;

export type BrandIconId = (typeof brandIcons)[number]["id"];
