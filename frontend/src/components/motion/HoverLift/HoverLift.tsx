"use client";

import type { AriaRole, CSSProperties, ReactNode } from "react";

import { motion } from "framer-motion";

import { useMotionSettings } from "@/lib/motion/scroll";
import { hoverLiftMotion } from "@/lib/motion/variants";

type HoverLiftProps = {
  children: ReactNode;
  as?: "article" | "div" | "section" | "li";
  className?: string;
  id?: string;
  role?: AriaRole;
  style?: CSSProperties;
};

export function HoverLift({
  children,
  as = "div",
  className,
  id,
  role,
  style,
}: HoverLiftProps) {
  const { prefersReducedMotion } = useMotionSettings();
  const MotionComponent =
    as === "article"
      ? motion.article
      : as === "section"
        ? motion.section
        : as === "li"
          ? motion.li
          : motion.div;

  if (prefersReducedMotion) {
    const StaticComponent = as;

    return (
      <StaticComponent className={className} id={id} role={role} style={style}>
        {children}
      </StaticComponent>
    );
  }

  return (
    <MotionComponent
      className={className}
      id={id}
      role={role}
      style={style}
      whileHover={hoverLiftMotion}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionComponent>
  );
}
