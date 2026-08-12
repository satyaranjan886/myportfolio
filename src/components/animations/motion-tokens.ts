/**
 * Shared motion tokens — keep animations short and subtle.
 * Decorative motion is gated with `useReducedMotion()` at call sites.
 */

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const motionDuration = {
  fast: 0.18,
  base: 0.32,
  slow: 0.42,
} as const;

export const revealOffsetY = 12;

export const fadeUp = {
  hidden: { opacity: 0, y: revealOffsetY },
  visible: { opacity: 1, y: 0 },
} as const;

export const fadeOnly = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
} as const;
