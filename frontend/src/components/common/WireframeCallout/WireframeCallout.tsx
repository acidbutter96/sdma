import Link from "next/link";

import { FadeIn } from "@/components/motion/FadeIn/FadeIn";

import styles from "./WireframeCallout.module.scss";

type WireframeCalloutProps = {
  title: string;
  body: string;
  actionLabel: string;
  actionHref: string;
};

export function WireframeCallout({
  title,
  body,
  actionLabel,
  actionHref,
}: WireframeCalloutProps) {
  return (
    <FadeIn className={styles.callout}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
      <Link href={actionHref} className={styles.action}>
        {actionLabel}
      </Link>
    </FadeIn>
  );
}
