/**
 * Whether a key event's target is somewhere the user types: a text `<input>`, a `<textarea>`, a
 * `<select>`, or anything inside a `contenteditable` or `role="textbox"` element. Global keyboard
 * shortcuts should leave those keys alone.
 */
export declare function isEditableTarget(target: EventTarget | null | undefined): boolean;
