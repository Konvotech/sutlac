import { jsx as _jsx } from "react/jsx-runtime";
import { GradientAvatar } from "@outpacelabs/avatars";
/** The accessible label and avatar seed used when no name is given. */
export const PROFILE_NAME_FALLBACK = "User";
export function profileSeed(value) {
    return value?.trim() || PROFILE_NAME_FALLBACK;
}
export function ProfileAvatar({ label, seed, size, }) {
    const accessibleLabel = label?.trim() || PROFILE_NAME_FALLBACK;
    return (_jsx("span", { className: "flex shrink-0 rounded-full ring-1 ring-border", role: "img", "aria-label": accessibleLabel, children: _jsx(GradientAvatar, { seed: profileSeed(seed ?? label), size: size }) }));
}
