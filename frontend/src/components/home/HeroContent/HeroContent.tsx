"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import { FadeIn } from "@/components/motion/FadeIn/FadeIn";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { useMotionSettings } from "@/lib/motion/scroll";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { routes } from "@/lib/routes";

import styles from "../HeroSection/HeroSection.module.scss";

export function HeroContent() {
  const { prefersReducedMotion } = useMotionSettings();

  return (
    <div className={styles.content}>
      <FadeIn>
        <Eyebrow>DARK LEATHER / METAL ARTIFACTS / MADE IN BRAZIL</Eyebrow>
      </FadeIn>
      <RevealText
        as="h1"
        className={styles.heroTitle}
        text={"BODY IS THE TEMPLE.\nCHAOS IS THE RITUAL."}
      />
      {prefersReducedMotion ? (
        <p className={styles.heroCopy}>
          Peças autorais em couro, correntes, spikes e ferragens para performance, club culture, drag, editorial e presença extrema.
        </p>
      ) : (
        <motion.p
          className={styles.heroCopy}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
        >
          Peças autorais em couro, correntes, spikes e ferragens para performance, club culture, drag, editorial e presença extrema.
        </motion.p>
      )}
      <Stagger className={styles.actions}>
        <Link href={routes.archive} className={styles.primaryAction}>
          VER ARCHIVE
        </Link>
        <Link href={routes.bespoke} className={styles.secondaryAction}>
          ENCOMENDAR
        </Link>
      </Stagger>
    </div>
  );
}
