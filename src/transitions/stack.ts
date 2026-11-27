/**
 * Adapted from Interlude's Stack transition.
 * The current page steps back like a card while a white sheet rises over it.
 */
export const STACK_TRANSITION = {
  scale: 0.9,
  dim: 0.5,
  leaveDurationMs: 1400,
  enterDurationMs: 600,
} as const;

export type StackTransitionPhase = "idle" | "leaving" | "entering";
