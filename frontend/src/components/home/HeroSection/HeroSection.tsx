"use client";

import { useEffect, useRef } from "react";

import { useReducedMotion } from "framer-motion";
import gsap from "gsap";

import { ChainDivider } from "@/components/decorative/ChainDivider/ChainDivider";

import { HeroContent } from "../HeroContent/HeroContent";
import { HeroMedia } from "../HeroMedia/HeroMedia";
import styles from "./HeroSection.module.scss";

export function HeroSection() {
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const hazeRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.8,
            ease: "power3.out",
          },
        );
      }

      if (hazeRef.current) {
        gsap.to(hazeRef.current, {
          yPercent: 8,
          duration: 5.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className={styles.hero}>
      <div ref={hazeRef} className={styles.bloodHaze} />
      <div className={styles.wrapper}>
        <HeroContent />
        <HeroMedia mediaRef={mediaRef} />
      </div>
      <ChainDivider />
    </section>
  );
}
