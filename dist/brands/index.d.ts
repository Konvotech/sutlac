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
export type { BrandIconComponent, BrandIconDefinition, BrandIconProps, BrandIconSource, } from "./create-brand-icon.js";
export { AnthropicIcon, ArfIcon, ClaudeCodeIcon, DeepSeekIcon, GeminiIcon, MetaIcon, MistralIcon, OllamaIcon, OpenAIIcon, OpencodeIcon, OpenRouterIcon, QwenIcon, XaiIcon, };
/** Agent harness logos. */
export declare const harnessBrandIcons: readonly [import("./create-brand-icon.js").BrandIconComponent<"claude-code">, import("./create-brand-icon.js").BrandIconComponent<"opencode">, import("./create-brand-icon.js").BrandIconComponent<"arf">];
/** Model vendor logos. */
export declare const vendorBrandIcons: readonly [import("./create-brand-icon.js").BrandIconComponent<"anthropic">, import("./create-brand-icon.js").BrandIconComponent<"openai">, import("./create-brand-icon.js").BrandIconComponent<"gemini">, import("./create-brand-icon.js").BrandIconComponent<"openrouter">, import("./create-brand-icon.js").BrandIconComponent<"ollama">, import("./create-brand-icon.js").BrandIconComponent<"xai">, import("./create-brand-icon.js").BrandIconComponent<"deepseek">, import("./create-brand-icon.js").BrandIconComponent<"mistral">, import("./create-brand-icon.js").BrandIconComponent<"meta">, import("./create-brand-icon.js").BrandIconComponent<"qwen">];
/** Every brand icon, harnesses first. */
export declare const brandIcons: readonly [import("./create-brand-icon.js").BrandIconComponent<"claude-code">, import("./create-brand-icon.js").BrandIconComponent<"opencode">, import("./create-brand-icon.js").BrandIconComponent<"arf">, import("./create-brand-icon.js").BrandIconComponent<"anthropic">, import("./create-brand-icon.js").BrandIconComponent<"openai">, import("./create-brand-icon.js").BrandIconComponent<"gemini">, import("./create-brand-icon.js").BrandIconComponent<"openrouter">, import("./create-brand-icon.js").BrandIconComponent<"ollama">, import("./create-brand-icon.js").BrandIconComponent<"xai">, import("./create-brand-icon.js").BrandIconComponent<"deepseek">, import("./create-brand-icon.js").BrandIconComponent<"mistral">, import("./create-brand-icon.js").BrandIconComponent<"meta">, import("./create-brand-icon.js").BrandIconComponent<"qwen">];
export type BrandIconId = (typeof brandIcons)[number]["id"];
