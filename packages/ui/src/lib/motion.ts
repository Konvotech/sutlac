type FlipOptions = {
  duration: number;
  easing: string;
  scale?: boolean;
};

export function motionDuration(value: string, fallback: number): number {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) return fallback;
  const unit = value.trim();
  if (unit.endsWith("ms")) return parsed;
  return unit.endsWith("s") ? parsed * 1_000 : parsed;
}

export function rootMotionDuration(variable: string, fallback: number): number {
  if (typeof document === "undefined") return fallback;
  return motionDuration(
    getComputedStyle(document.documentElement).getPropertyValue(variable),
    fallback,
  );
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function animateFlip(
  element: HTMLElement,
  previous: DOMRect,
  current: DOMRect,
  { duration, easing, scale = false }: FlipOptions,
): Animation | undefined {
  if (prefersReducedMotion() || typeof element.animate !== "function") return;

  if (current.width === 0 || current.height === 0) return;

  const deltaX = previous.left - current.left;
  const deltaY = previous.top - current.top;
  const scaleX = scale ? previous.width / current.width : 1;
  const scaleY = scale ? previous.height / current.height : 1;
  const moved = Math.abs(deltaX) > 0.5 || Math.abs(deltaY) > 0.5;
  const resized = scale && (Math.abs(scaleX - 1) > 0.005 || Math.abs(scaleY - 1) > 0.005);
  if (!moved && !resized) return;

  return element.animate(
    [
      { transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})` },
      { transform: "translate(0, 0) scale(1, 1)" },
    ],
    { duration, easing },
  );
}
