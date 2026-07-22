import type { Variants } from "framer-motion";

import { durations, easings } from "./transitions";

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: durations.slow,
      ease: easings.atmospheric,
    },
  },
};

export const revealUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slow,
      ease: easings.atmospheric,
    },
  },
};

export const mediaZoomVariants: Variants = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.slower,
      ease: easings.atmospheric,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

export const revealTextContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
};

export const revealTextWordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: "110%",
  },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: durations.base,
      ease: easings.atmospheric,
    },
  },
};

export const hoverLiftMotion = {
  y: -10,
  scale: 1.012,
};

export function getSectionRevealVariants(origin: "up" | "left" | "right"): Variants {
  const axis =
    origin === "left"
      ? { x: -54, y: 0 }
      : origin === "right"
        ? { x: 54, y: 0 }
        : { x: 0, y: 38 };

  return {
    hidden: {
      opacity: 0,
      scale: 0.985,
      ...axis,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        duration: durations.slower,
        ease: easings.atmospheric,
      },
    },
  };
}

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 18, scale: 0.995 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: durations.slow,
      ease: easings.atmospheric,
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.996,
    transition: {
      duration: durations.base,
      ease: "easeOut",
    },
  },
};
