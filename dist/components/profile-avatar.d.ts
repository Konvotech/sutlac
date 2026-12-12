/** The accessible label and avatar seed used when no name is given. */
export declare const PROFILE_NAME_FALLBACK = "User";
export declare function profileSeed(value?: string): string;
export declare function ProfileAvatar({ label, seed, size, }: {
    label?: string;
    seed?: string;
    size: number;
}): import("react").JSX.Element;
