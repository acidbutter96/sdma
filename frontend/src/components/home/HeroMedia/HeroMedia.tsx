import type { RefObject } from "react";

import { motion } from "framer-motion";

import { InvertedCross } from "@/components/decorative/InvertedCross/InvertedCross";
import { MediaZoom } from "@/components/motion/MediaZoom/MediaZoom";
import { useMotionSettings } from "@/lib/motion/scroll";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";

import styles from "../HeroSection/HeroSection.module.scss";

type HeroMediaProps = {
  mediaRef?: RefObject<HTMLDivElement | null>;
};

export function HeroMedia({ mediaRef }: HeroMediaProps) {
  const { prefersReducedMotion } = useMotionSettings();

  return (
    <div ref={mediaRef} className={styles.mediaWrap}>
      <MediaZoom className={styles.mediaStage} intensity="medium">
        <MediaPlaceholder className={styles.heroMedia} label="Hero editorial image" />
      </MediaZoom>
      <div className={styles.mediaOverlay} />
      <div className={styles.mediaGrain} />
      {prefersReducedMotion ? (
        <div className={styles.crossAccent}>
          <InvertedCross size={220} />
        </div>
      ) : (
        <motion.div
          animate={{ y: [0, -10, 0], opacity: [0.32, 0.48, 0.32] }}
          className={styles.crossAccent}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          <InvertedCross size={220} />
        </motion.div>
      )}
    </div>
  );
}
