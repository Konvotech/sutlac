import * as React from "react";
/**
 * The accessible label and avatar seed used when no name is given, without a `fallbackName` or
 * a `StringsProvider` `profileName`.
 */
export declare const PROFILE_NAME_FALLBACK = "User";
/** The avatar seed for a name: the trimmed name, else `fallback` ("User" by default). */
export declare function profileSeed(value?: string, fallback?: string): string;
export type ProfileAvatarProps = {
    /** Who it is, for screen readers. */
    label?: string;
    /** What picks the gradient, e.g. the account id. Default: `label`. */
    seed?: string;
    /** In pixels. */
    size: number;
    /**
     * The picture the person uploaded. The gradient shows instead when there is none, or when it
     * fails to load.
     */
    imageUrl?: string | null;
    /**
     * The name (and seed) for someone without a `label` or `seed`. Default: the `profileName`
     * string, "User" unless a `StringsProvider` sets it.
     */
    fallbackName?: string;
    className?: string;
};
/**
 * A person's avatar: their picture when they uploaded one, else a gradient drawn from `seed`, so
 * each person keeps the same colours everywhere.
 */
export declare function ProfileAvatar({ label, seed, size, imageUrl, fallbackName, className, }: ProfileAvatarProps): React.JSX.Element;
