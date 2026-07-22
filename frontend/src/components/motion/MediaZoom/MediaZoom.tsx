"use client";

import type { CSSProperties, ReactNode } from "react";

import { useRef } from "react";

import { motion, useScroll, useTransform } from "framer-motion";

import { useMotionSettings } from "@/lib/motion/scroll";

type MediaZoomProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  intensity?: "soft" | "medium";
};

export function MediaZoom({
  children,
  className,
  style,
  intensity = "soft",
}: MediaZoomProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useMotionSettings();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scaleRange = intensity === "medium" ? [0.94, 1.04, 0.98] : [0.97, 1.025, 0.99];
  const yRange = intensity === "medium" ? [28, -24] : [16, -14];

  const scale = useTransform(scrollYProgress, [0, 0.45, 1], scaleRange);
  const y = useTransform(scrollYProgress, [0, 1], yRange);

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, scale, y, willChange: "transform" }}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
