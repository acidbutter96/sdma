"use client";

import type { AriaRole, CSSProperties } from "react";

import { motion } from "framer-motion";

import { useMotionSettings } from "@/lib/motion/scroll";
import { revealTextContainerVariants, revealTextWordVariants } from "@/lib/motion/variants";

type RevealTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  id?: string;
  role?: AriaRole;
  style?: CSSProperties;
};

function createWords(text: string) {
  return text.split("\n").map((line) => line.split(" "));
}

export function RevealText({
  text,
  as = "span",
  className,
  id,
  role,
  style,
}: RevealTextProps) {
  const { prefersReducedMotion, viewport } = useMotionSettings();
  const lines = createWords(text);

  if (prefersReducedMotion) {
    const StaticComponent = as;

    return (
      <StaticComponent className={className} id={id} role={role} style={style}>
        {lines.map((line, lineIndex) => (
          <span key={`${line.join("-")}-${lineIndex}`} style={{ display: "block" }}>
            {line.join(" ")}
          </span>
        ))}
      </StaticComponent>
    );
  }

  const MotionComponent =
    as === "h1"
      ? motion.h1
      : as === "h2"
        ? motion.h2
        : as === "h3"
          ? motion.h3
          : as === "p"
            ? motion.p
            : motion.span;

  return (
    <MotionComponent
      aria-label={text.replace(/\n/g, " ")}
      className={className}
      id={id}
      initial="hidden"
      role={role}
      style={style}
      viewport={viewport}
      whileInView="visible"
      variants={revealTextContainerVariants}
    >
      {lines.map((line, lineIndex) => (
        <span
          key={`${line.join("-")}-${lineIndex}`}
          style={{ display: "block", overflow: "hidden" }}
        >
          {line.map((word, wordIndex) => (
            <motion.span
              key={`${word}-${lineIndex}-${wordIndex}`}
              style={{ display: "inline-block", marginRight: "0.28em" }}
              variants={revealTextWordVariants}
            >
              {word}
            </motion.span>
          ))}
        </span>
      ))}
    </MotionComponent>
  );
}
