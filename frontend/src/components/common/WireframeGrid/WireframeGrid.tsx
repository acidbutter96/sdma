import Link from "next/link";

import { FadeIn } from "@/components/motion/FadeIn/FadeIn";
import { Stagger } from "@/components/motion/Stagger/Stagger";

import styles from "./WireframeGrid.module.scss";

type WireframeGridItem = {
  title: string;
  body: string;
  meta?: string;
  href?: string;
  linkLabel?: string;
};

type WireframeGridProps = {
  items: WireframeGridItem[];
};

export function WireframeGrid({ items }: WireframeGridProps) {
  return (
    <Stagger className={styles.grid}>
      {items.map((item) => (
        <FadeIn
          key={`${item.title}-${item.meta ?? "card"}`}
          className={styles.card}
          as="article"
        >
          {item.meta ? <p className={styles.meta}>{item.meta}</p> : null}
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.body}>{item.body}</p>
          {item.href ? (
            <Link href={item.href} className={styles.link}>
              {item.linkLabel ?? "Abrir seção"}
            </Link>
          ) : null}
        </FadeIn>
      ))}
    </Stagger>
  );
}
