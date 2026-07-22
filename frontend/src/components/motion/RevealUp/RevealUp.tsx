"use client";

import type { AriaRole, CSSProperties, ReactNode } from "react";

import { motion } from "framer-motion";

import { useMotionSettings } from "@/lib/motion/scroll";
import { revealUpVariants } from "@/lib/motion/variants";

type RevealUpProps = {
  as?: "article" | "div" | "section";
  children: ReactNode;
  className?: string;
  id?: string;
  role?: AriaRole;
  style?: CSSProperties;
  "aria-label"?: string;
};

export function RevealUp({
  as = "div",
  children,
  className,
  ...props
}: RevealUpProps) {
  const { prefersReducedMotion, viewport } = useMotionSettings();
  const MotionComponent =
    as === "article" ? motion.article : as === "section" ? motion.section : motion.div;

  if (prefersReducedMotion) {
    const StaticComponent = as;

    return (
      <StaticComponent className={className} {...props}>
        {children}
      </StaticComponent>
    );
  }

  return (
    <MotionComponent
      aria-label={props["aria-label"]}
      className={className}
      id={props.id}
      initial="hidden"
      role={props.role}
      style={props.style}
      whileInView="visible"
      viewport={viewport}
      variants={revealUpVariants}
    >
      {children}
    </MotionComponent>
  );
}
