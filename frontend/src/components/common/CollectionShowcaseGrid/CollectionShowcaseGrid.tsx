import Link from "next/link";

import { HoverLift } from "@/components/motion/HoverLift/HoverLift";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { FadeIn } from "@/components/motion/FadeIn/FadeIn";
import { MediaZoom } from "@/components/motion/MediaZoom/MediaZoom";
import { Stagger } from "@/components/motion/Stagger/Stagger";

import styles from "./CollectionShowcaseGrid.module.scss";

type CollectionShowcaseItem = {
  title: string;
  body: string;
  href: string;
  hint: string;
  mediaLabel: string;
};

type CollectionShowcaseGridProps = {
  items: CollectionShowcaseItem[];
};

export function CollectionShowcaseGrid({
  items,
}: CollectionShowcaseGridProps) {
  return (
    <Stagger className={styles.grid}>
      {items.map((item) => (
        <FadeIn key={item.href} as="article">
          <HoverLift className={styles.card} as="article">
            <Link href={item.href} className={styles.mediaLink}>
              <MediaZoom intensity="medium">
                <MediaPlaceholder label={item.mediaLabel} className={styles.media as never} />
              </MediaZoom>
            </Link>
            <div className={styles.copy}>
              <h3 className={styles.title}>
                <Link href={item.href} className={styles.titleLink}>
                  {item.title}
                </Link>
              </h3>
              <p className={styles.meta}>{item.hint}</p>
            </div>
          </HoverLift>
        </FadeIn>
      ))}
    </Stagger>
  );
}
