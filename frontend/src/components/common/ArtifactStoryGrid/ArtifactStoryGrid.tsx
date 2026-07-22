import { Badge } from "@/components/ui/Badge/Badge";
import { HoverLift } from "@/components/motion/HoverLift/HoverLift";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { FadeIn } from "@/components/motion/FadeIn/FadeIn";
import { MediaZoom } from "@/components/motion/MediaZoom/MediaZoom";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import type { ArtifactStatus } from "@/types/artifact";

import styles from "./ArtifactStoryGrid.module.scss";

type ArtifactStoryItem = {
  title: string;
  body: string;
  href: string;
  code: string;
  mediaLabel: string;
  status: ArtifactStatus | "sold_out";
  priceLabel?: string;
};

type ArtifactStoryGridProps = {
  items: ArtifactStoryItem[];
  columns?: 2 | 3;
};

export function ArtifactStoryGrid({
  items,
  columns = 2,
}: ArtifactStoryGridProps) {
  return (
    <Stagger
      className={`${styles.grid} ${columns === 3 ? styles.columns3 : ""}`.trim()}
    >
      {items.map((item) => (
        <FadeIn key={item.href} as="article">
          <HoverLift className={styles.card} as="article">
            <MediaZoom intensity="soft">
              <MediaPlaceholder label={item.mediaLabel} className={styles.visual as never} />
            </MediaZoom>
            <div className={styles.top}>
              <p className={styles.code}>{item.code}</p>
              <Badge variant={item.status}>{item.status.replace("_", " ")}</Badge>
            </div>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.body}>{item.body}</p>
            <div className={styles.footer}>
              {item.priceLabel ? <p className={styles.price}>{item.priceLabel}</p> : null}
              <TextButton href={item.href}>Details</TextButton>
            </div>
          </HoverLift>
        </FadeIn>
      ))}
    </Stagger>
  );
}
