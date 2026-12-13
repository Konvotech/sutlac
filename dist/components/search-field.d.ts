import * as React from "react";
type SearchFieldProps = Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "type" | "onSubmit"> & {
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
declare function SearchField({ value: valueProp, defaultValue, onValueChange, onSubmit, onClear, label, clearLabel, loading, className, inputClassName, landmark, disabled, ref, onChange, onKeyDown, ...props }: SearchFieldProps): React.JSX.Element;
export { SearchField, type SearchFieldProps };
