"use client";

import { useReducedMotion } from "framer-motion";

import { viewport } from "./transitions";

export function useMotionSettings() {
  const prefersReducedMotion = useReducedMotion();

  return {
    prefersReducedMotion,
    viewport: prefersReducedMotion
      ? { once: true, amount: 0 }
      : viewport,
  };
}
