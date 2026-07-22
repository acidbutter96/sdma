"use client";

import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { HoverLift } from "@/components/motion/HoverLift/HoverLift";
import { MediaZoom } from "@/components/motion/MediaZoom/MediaZoom";
import { useMotionSettings } from "@/lib/motion/scroll";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";

import styles from "./CinematicGallery.module.scss";

type CinematicGalleryItem = {
  id: string;
  label: string;
  caption: string;
};

type CinematicGalleryProps = {
  items: CinematicGalleryItem[];
};

export function CinematicGallery({ items }: CinematicGalleryProps) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const { prefersReducedMotion } = useMotionSettings();
  const selectedItem = items.find((item) => item.id === selectedId) ?? items[0];

  if (!selectedItem) {
    return null;
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.stage}>
        {prefersReducedMotion ? (
          <div className={styles.stageFrame}>
            <MediaZoom className={styles.mediaMotion} intensity="medium">
              <MediaPlaceholder
                className={styles.media}
                label={selectedItem.label}
              />
            </MediaZoom>
            <div className={styles.overlay} />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedItem.id}
              className={styles.stageFrame}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <MediaZoom className={styles.mediaMotion} intensity="medium">
                <MediaPlaceholder
                  className={styles.media}
                  label={selectedItem.label}
                />
              </MediaZoom>
              <div className={styles.overlay} />
            </motion.div>
          </AnimatePresence>
        )}
        {prefersReducedMotion ? (
          <p className={styles.caption}>{selectedItem.caption}</p>
        ) : (
          <motion.p
            key={`${selectedItem.id}-caption`}
            className={styles.caption}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {selectedItem.caption}
          </motion.p>
        )}
      </div>

      <div className={styles.thumbnails}>
        {items.map((item, index) => {
          const isActive = item.id === selectedItem.id;

          return (
            <HoverLift key={item.id} className={styles.thumbWrap}>
              <button
                type="button"
                className={`${styles.thumbButton} ${isActive ? styles.active : ""}`.trim()}
                onClick={() => setSelectedId(item.id)}
              >
                <span className={styles.thumbIndex}>{`0${index + 1}`}</span>
                <span className={styles.thumbLabel}>{item.label}</span>
              </button>
            </HoverLift>
          );
        })}
      </div>
    </div>
  );
}
