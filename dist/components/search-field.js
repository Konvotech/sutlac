"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Search01 as Search, X01 as X } from "@konvotech/sutlac-icons";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group.js";
import { Spinner } from "./spinner.js";
/**
 * A search box: a search icon, the text, and a clear button while there is text. It is a
 * `search` landmark, not a form, so it can sit inside one; `landmark={false}` drops the landmark
 * inside a filter bar that has `role="search"` itself.
 */
function SearchField({ value: valueProp, defaultValue = "", onValueChange, onSubmit, onClear, label, clearLabel, loading = false, className, inputClassName, landmark = true, disabled, ref, onChange, onKeyDown, ...props }) {
    const strings = useStrings();
    const [inner, setInner] = React.useState(defaultValue);
    const value = valueProp ?? inner;
    const input = React.useRef(null);
    const setInput = React.useCallback((element) => {
        input.current = element;
        if (typeof ref === "function")
            ref(element);
        else if (ref)
            ref.current = element;
    }, [ref]);
    const change = (next) => {
        setInner(next);
        onValueChange?.(next);
    };
    return (_jsxs(InputGroup, { role: landmark ? "search" : undefined, "data-slot": "search-field", "data-disabled": disabled || undefined, className: className, children: [_jsx(InputGroupAddon, { children: loading ? (_jsx(Spinner, { "data-slot": "search-field-loading", role: undefined, "aria-label": undefined })) : (_jsx(Search, { "aria-hidden": "true" })) }), _jsx(InputGroupInput, { ref: setInput, type: "search", enterKeyHint: "search", autoCapitalize: "off", autoCorrect: "off", spellCheck: false, "aria-label": label ?? strings.search, disabled: disabled, value: value, onChange: (event) => {
                    onChange?.(event);
                    change(event.target.value);
                }, onKeyDown: (event) => {
                    onKeyDown?.(event);
                    if (event.defaultPrevented || event.key !== "Enter" || event.nativeEvent.isComposing)
                        return;
                    if (!onSubmit)
                        return;
                    event.preventDefault();
                    onSubmit(value);
                    input.current?.blur();
                }, 
                // The field has its own clear button.
                className: cn("[&::-webkit-search-cancel-button]:hidden", inputClassName), ...props }), value && !disabled ? (_jsx(InputGroupAddon, { align: "inline-end", children: _jsx(InputGroupButton, { size: "icon-xs", "data-slot": "search-field-clear", "aria-label": clearLabel ?? strings.clearSearch, onClick: () => {
                        change("");
                        onClear?.();
                        input.current?.focus();
                    }, children: _jsx(X, {}) }) })) : null] }));
}
export { SearchField };
