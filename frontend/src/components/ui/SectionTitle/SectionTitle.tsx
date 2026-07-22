import type { ReactNode } from "react";

import styles from "./SectionTitle.module.scss";

type SectionTitleProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
};

export function SectionTitle({
  children,
  as: Component = "h2",
}: SectionTitleProps) {
  return <Component className={styles.title}>{children}</Component>;
}
