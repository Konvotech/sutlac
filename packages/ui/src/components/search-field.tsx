"use client";

import * as React from "react";
import { Search01 as Search, X01 as X } from "@konvotech/sutlac-icons";

import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group.js";
import { Spinner } from "./spinner.js";

type SearchFieldProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "type" | "onSubmit"
> & {
  /** The text, when the parent holds it. */
  value?: string;
  /** The text to start with, when the field holds it. */
  defaultValue?: string;
  /** Called with the text on every change, and with `""` when it is cleared. */
  onValueChange?: (value: string) => void;
  /**
   * Called with the text on Enter (a phone keyboard's search key), for a list that does more
   * with it than narrow as you type. The field then lets go of the focus, so the on-screen
   * keyboard closes.
   */
  onSubmit?: (value: string) => void;
  /** Called after the clear button emptied the field. */
  onClear?: () => void;
  /** The field's accessible name. Default: the `search` string ("Search"). */
  label?: string;
  /** The clear button's accessible name. Default: the `clearSearch` string ("Clear search"). */
  clearLabel?: string;
  /** Shows a spinner in place of the search icon while results load. */
  loading?: boolean;
  /** Classes for the `<input>`; `className` goes to the field's box. */
  inputClassName?: string;
  /**
   * `false`: the field is not a `search` landmark of its own, for a filter bar (or a form) that
   * already is one. Default `true`.
   */
  landmark?: boolean;
};

/**
 * A search box: a search icon, the text, and a clear button while there is text. It is a
 * `search` landmark, not a form, so it can sit inside one; `landmark={false}` drops the landmark
 * inside a filter bar that has `role="search"` itself.
 */
function SearchField({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onClear,
  label,
  clearLabel,
  loading = false,
  className,
  inputClassName,
  landmark = true,
  disabled,
  ref,
  onChange,
  onKeyDown,
  ...props
}: SearchFieldProps) {
  const strings = useStrings();
  const [inner, setInner] = React.useState(defaultValue);
  const value = valueProp ?? inner;
  const input = React.useRef<HTMLInputElement | null>(null);
  const setInput = React.useCallback(
    (element: HTMLInputElement | null) => {
      input.current = element;
      if (typeof ref === "function") ref(element);
      else if (ref) ref.current = element;
    },
    [ref],
  );
  const change = (next: string) => {
    setInner(next);
    onValueChange?.(next);
  };

  return (
    <InputGroup
      role={landmark ? "search" : undefined}
      data-slot="search-field"
      data-disabled={disabled || undefined}
      className={className}
    >
      <InputGroupAddon>
        {loading ? (
          <Spinner data-slot="search-field-loading" role={undefined} aria-label={undefined} />
        ) : (
          <Search aria-hidden="true" />
        )}
      </InputGroupAddon>
      <InputGroupInput
        ref={setInput}
        type="search"
        enterKeyHint="search"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label={label ?? strings.search}
        disabled={disabled}
        value={value}
        onChange={(event) => {
          onChange?.(event);
          change(event.target.value);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || event.key !== "Enter" || event.nativeEvent.isComposing)
            return;
          if (!onSubmit) return;
          event.preventDefault();
          onSubmit(value);
          input.current?.blur();
        }}
        // The field has its own clear button.
        className={cn("[&::-webkit-search-cancel-button]:hidden", inputClassName)}
        {...props}
      />
      {value && !disabled ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            data-slot="search-field-clear"
            aria-label={clearLabel ?? strings.clearSearch}
            onClick={() => {
              change("");
              onClear?.();
              input.current?.focus();
            }}
          >
            <X />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  );
}

export { SearchField, type SearchFieldProps };
