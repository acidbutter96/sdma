"use client";

import type { AriaRole, CSSProperties, ReactNode } from "react";

import { motion } from "framer-motion";

import { useMotionSettings } from "@/lib/motion/scroll";
import { getSectionRevealVariants } from "@/lib/motion/variants";

type SectionRevealProps = {
  children: ReactNode;
  as?: "article" | "div" | "section";
  className?: string;
  id?: string;
  role?: AriaRole;
  style?: CSSProperties;
  origin?: "up" | "left" | "right";
};

export function SectionReveal({
  children,
  as = "div",
  className,
  id,
  role,
  style,
  origin = "up",
}: SectionRevealProps) {
  const { prefersReducedMotion, viewport } = useMotionSettings();
  const variants = getSectionRevealVariants(origin);
  const MotionComponent =
    as === "article" ? motion.article : as === "section" ? motion.section : motion.div;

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
      initial="hidden"
      role={role}
      style={style}
      viewport={viewport}
      whileInView="visible"
      variants={variants}
    >
      {children}
    </MotionComponent>
  );
}
