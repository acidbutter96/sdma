import type { ReactNode } from "react";

import styles from "./AdminCard.module.scss";

type AdminCardProps = {
  title: string;
  value?: string;
  children?: ReactNode;
};

export function AdminCard({ title, value, children }: AdminCardProps) {
  return (
    <article className={styles.card}>
      <p className={styles.title}>{title}</p>
      {value ? <p className={styles.value}>{value}</p> : null}
      {children}
    </article>
  );
}
