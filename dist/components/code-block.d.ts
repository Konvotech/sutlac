import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import { Button } from "./button.js";
declare const codeBlockVariants: (props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function CodeBlock({ className, variant, size, ...props }: React.ComponentProps<"div"> & VariantProps<typeof codeBlockVariants> & {
    size?: "default" | "sm";
}): React.JSX.Element;
declare function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockCopyButton({ value, variant, size, className, onClick, ...props }: React.ComponentProps<typeof Button> & {
    value: string;
}): React.JSX.Element;
/**
 * Colours code: gets the text and its language, returns one node per line (or a promise of
 * them), or `null` for a language it does not know. `highlightCode` from
 * `@konvotech/sutlac/lib/highlighter` is one (it needs the `shiki` peer); any other
 * highlighter that returns React nodes per line fits as well.
 */
type CodeBlockHighlighter = (code: string, language: string) => readonly React.ReactNode[] | null | Promise<readonly React.ReactNode[] | null>;
declare function CodeBlockContent({ className, children, style, wrap, lineNumbers, startLine, language, highlight, highlightMaxLength, ...props }: React.ComponentProps<"pre"> & {
    wrap?: boolean;
    lineNumbers?: boolean;
    startLine?: number;
    /** The code's language, for `highlight` (and as `data-language`). */
    language?: string | undefined;
    /**
     * Colours the code when the children are a string and `language` is set. The code shows
     * plain until the highlighter answers, and stays plain when it returns `null` or fails.
     * Pass `highlightCode` from `@konvotech/sutlac/lib/highlighter` (shiki, loaded on first use),
     * or your own. sutlac does not import a highlighter by itself.
     */
    highlight?: CodeBlockHighlighter | undefined;
    /** Code longer than this many characters is not highlighted. Default 40 000. */
    highlightMaxLength?: number;
}): React.JSX.Element;
declare const codeBlockLineVariants: (props?: ({
    variant?: "default" | "added" | "removed" | "highlighted" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function CodeBlockLine({ className, variant, children, ...props }: React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>): React.JSX.Element;
declare function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { type CodeBlockHighlighter, CodeBlock, CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockCopyButton, CodeBlockContent, CodeBlockLine, CodeBlockFooter, };
