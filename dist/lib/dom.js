/** Input types that take no text: a shortcut key pressed on them is not "typing". */
const NON_TEXT_INPUT_TYPES = new Set([
    "button",
    "checkbox",
    "color",
    "file",
    "image",
    "radio",
    "range",
    "reset",
    "submit",
]);
/**
 * Whether a key event's target is somewhere the user types: a text `<input>`, a `<textarea>`, a
 * `<select>`, or anything inside a `contenteditable` or `role="textbox"` element. Global keyboard
 * shortcuts should leave those keys alone.
 */
export function isEditableTarget(target) {
    if (!target || typeof Element === "undefined" || !(target instanceof Element))
        return false;
    const field = target.closest("input, textarea, select, [contenteditable], [role='textbox']");
    if (!field)
        return false;
    if (field instanceof HTMLInputElement)
        return !NON_TEXT_INPUT_TYPES.has(field.type);
    if (field.hasAttribute("contenteditable"))
        return field.getAttribute("contenteditable") !== "false";
    return true;
}
