import type { Transition } from 'motion/react';
export const motionTokens = {
  fast: 0.18, normal: 0.35, reveal: 0.6, slow: 0.85,
  easeOut: [0.22, 1, 0.36, 1], easeInOut: [0.76, 0, 0.24, 1],
} as const;
export const revealTransition: Transition = { duration: motionTokens.reveal, ease: motionTokens.easeOut };
