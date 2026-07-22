import type { ReactNode } from "react";

import styles from "./AdminDetailSection.module.scss";

type AdminDetailSectionProps = {
  title: string;
  children: ReactNode;
};

export function AdminDetailSection({
  title,
  children,
}: AdminDetailSectionProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
