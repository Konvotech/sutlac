"use client";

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
export function profileSeed(value?: string, fallback: string = PROFILE_NAME_FALLBACK): string {
  return value?.trim() || fallback;
}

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
export function ProfileAvatar({
  label,
  seed,
  size,
  imageUrl,
  fallbackName,
  className,
}: ProfileAvatarProps) {
  const strings = useStrings();
  const fallback = fallbackName ?? strings.profileName;
  const accessibleLabel = label?.trim() || fallback;
  // The URL that failed, so a new picture is tried again.
  const [failedUrl, setFailedUrl] = React.useState<string | null>(null);
  const picture = imageUrl && imageUrl !== failedUrl ? imageUrl : null;
  return (
    <span
      data-slot="profile-avatar"
      data-image={picture ? "" : undefined}
      className={cn("flex shrink-0 overflow-hidden rounded-full ring-1 ring-border", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={accessibleLabel}
    >
      {picture ? (
        <img
          key={picture}
          src={picture}
          alt=""
          width={size}
          height={size}
          className="size-full object-cover"
          onError={() => setFailedUrl(picture)}
        />
      ) : (
        <GradientAvatar seed={profileSeed(seed ?? label, fallback)} size={size} />
      )}
    </span>
  );
}
