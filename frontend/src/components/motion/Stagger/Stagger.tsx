"use client";

import type { AriaRole, CSSProperties, ReactNode } from "react";

import { motion } from "framer-motion";

import { useMotionSettings } from "@/lib/motion/scroll";
import { staggerContainerVariants } from "@/lib/motion/variants";

type StaggerProps = {
  children: ReactNode;
  as?: "div" | "ul";
  className?: string;
  id?: string;
  role?: AriaRole;
  style?: CSSProperties;
  "aria-label"?: string;
};

export function Stagger({
  children,
  as = "div",
  className,
  ...props
}: StaggerProps) {
  const { prefersReducedMotion, viewport } = useMotionSettings();
  const MotionComponent = as === "ul" ? motion.ul : motion.div;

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
      variants={staggerContainerVariants}
    >
      {children}
    </MotionComponent>
  );
}
