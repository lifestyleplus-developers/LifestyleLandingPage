"use client";

import { useScroll, useSpring, useReducedMotion, useMotionValue } from "framer-motion";

/** Default entrance: section top at 90% of the viewport → its centre at 55%. */
export const ENTRANCE_OFFSET = ["start 90%", "center 55%"];

/** Light spring so the scroll-linked motion glides instead of tracking the wheel 1:1. */
const SMOOTHING = { stiffness: 140, damping: 30, mass: 0.4 };

/**
 * Progress (0 → 1) of a section scrolling into view, smoothed with a spring.
 * Map it with useTransform to fade, scale or lift the section's parts in.
 * People who prefer reduced motion get 1 straight away, so nothing animates.
 * Pass `offset` for a section whose centre can never reach the default end point.
 */
export function useScrollEntrance(targetRef, offset = ENTRANCE_OFFSET) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: targetRef, offset });
  const smoothed = useSpring(scrollYProgress, SMOOTHING);
  const settled = useMotionValue(1);
  return prefersReducedMotion ? settled : smoothed;
}
