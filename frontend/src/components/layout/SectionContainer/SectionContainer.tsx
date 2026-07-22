import type { ReactNode } from "react";

import styles from "./SectionContainer.module.scss";

type SectionContainerProps = {
  children: ReactNode;
};

export function SectionContainer({ children }: SectionContainerProps) {
  return <section className={styles.section}>{children}</section>;
}
