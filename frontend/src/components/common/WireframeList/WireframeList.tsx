import { FadeIn } from "@/components/motion/FadeIn/FadeIn";
import { HoverLift } from "@/components/motion/HoverLift/HoverLift";
import { Stagger } from "@/components/motion/Stagger/Stagger";

import styles from "./WireframeList.module.scss";

type WireframeListItem = {
  title: string;
  body: string;
  meta?: string;
};

type WireframeListProps = {
  items: WireframeListItem[];
};

export function WireframeList({ items }: WireframeListProps) {
  return (
    <Stagger className={styles.list} as="ul">
      {items.map((item) => (
        <FadeIn key={`${item.title}-${item.meta ?? "item"}`} as="li">
          <HoverLift className={styles.item} as="li">
            {item.meta ? <p className={styles.meta}>{item.meta}</p> : null}
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.body}>{item.body}</p>
          </HoverLift>
        </FadeIn>
      ))}
    </Stagger>
  );
}
