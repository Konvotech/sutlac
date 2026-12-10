import { GradientAvatar } from "@outpacelabs/avatars";

/** The accessible label and avatar seed used when no name is given. */
export const PROFILE_NAME_FALLBACK = "User";

export function profileSeed(value?: string): string {
  return value?.trim() || PROFILE_NAME_FALLBACK;
}

export function ProfileAvatar({
  label,
  seed,
  size,
}: {
  label?: string;
  seed?: string;
  size: number;
}) {
  const accessibleLabel = label?.trim() || PROFILE_NAME_FALLBACK;
  return (
    <span
      className="flex shrink-0 rounded-full ring-1 ring-border"
      role="img"
      aria-label={accessibleLabel}
    >
      <GradientAvatar seed={profileSeed(seed ?? label)} size={size} />
    </span>
  );
}
