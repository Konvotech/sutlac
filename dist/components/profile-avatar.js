"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { GradientAvatar } from "@outpacelabs/avatars";
import { useStrings } from "../lib/strings.js";
import { cn } from "../lib/utils.js";
/**
 * The accessible label and avatar seed used when no name is given, without a `fallbackName` or
 * a `StringsProvider` `profileName`.
 */
export const PROFILE_NAME_FALLBACK = "User";
/** The avatar seed for a name: the trimmed name, else `fallback` ("User" by default). */
export function profileSeed(value, fallback = PROFILE_NAME_FALLBACK) {
    return value?.trim() || fallback;
}
/**
 * A person's avatar: their picture when they uploaded one, else a gradient drawn from `seed`, so
 * each person keeps the same colours everywhere.
 */
export function ProfileAvatar({ label, seed, size, imageUrl, fallbackName, className, }) {
    const strings = useStrings();
    const fallback = fallbackName ?? strings.profileName;
    const accessibleLabel = label?.trim() || fallback;
    // The URL that failed, so a new picture is tried again.
    const [failedUrl, setFailedUrl] = React.useState(null);
    const picture = imageUrl && imageUrl !== failedUrl ? imageUrl : null;
    return (_jsx("span", { "data-slot": "profile-avatar", "data-image": picture ? "" : undefined, className: cn("flex shrink-0 overflow-hidden rounded-full ring-1 ring-border", className), style: { width: size, height: size }, role: "img", "aria-label": accessibleLabel, children: picture ? (_jsx("img", { src: picture, alt: "", width: size, height: size, className: "size-full object-cover", onError: () => setFailedUrl(picture) }, picture)) : (_jsx(GradientAvatar, { seed: profileSeed(seed ?? label, fallback), size: size })) }));
}
