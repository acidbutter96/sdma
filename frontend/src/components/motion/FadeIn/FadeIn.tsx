"use client";

import type { AriaRole, CSSProperties, ReactNode } from "react";

import { motion } from "framer-motion";

import { useMotionSettings } from "@/lib/motion/scroll";
import { fadeInVariants } from "@/lib/motion/variants";

type FadeInProps = {
  as?: "article" | "div" | "section" | "li";
  children: ReactNode;
  className?: string;
  id?: string;
  role?: AriaRole;
  style?: CSSProperties;
  "aria-label"?: string;
};

export function FadeIn({
  as = "div",
  children,
  className,
  ...props
}: FadeInProps) {
  const { prefersReducedMotion, viewport } = useMotionSettings();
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
      variants={fadeInVariants}
    >
      {children}
    </MotionComponent>
  );
}
