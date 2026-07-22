import { InvertedCross } from "@/components/decorative/InvertedCross/InvertedCross";
import { FadeIn } from "@/components/motion/FadeIn/FadeIn";
import { HoverLift } from "@/components/motion/HoverLift/HoverLift";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { TextButton } from "@/components/ui/TextButton/TextButton";

import styles from "./JournalStoryGrid.module.scss";

type JournalStoryItem = {
  title: string;
  body: string;
  href: string;
  meta: string;
};

type JournalStoryGridProps = {
  items: JournalStoryItem[];
  actionLabel?: string;
};

export function JournalStoryGrid({
  items,
  actionLabel = "Ler entrada",
}: JournalStoryGridProps) {
  return (
    <Stagger className={styles.grid}>
      {items.map((item) => (
        <FadeIn key={item.href} as="article">
          <HoverLift className={styles.card} as="article">
            <div className={styles.top}>
              <p className={styles.meta}>{item.meta}</p>
              <InvertedCross size={52} />
            </div>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.body}>{item.body}</p>
            <TextButton href={item.href}>{actionLabel}</TextButton>
          </HoverLift>
        </FadeIn>
      ))}
    </Stagger>
  );
}
