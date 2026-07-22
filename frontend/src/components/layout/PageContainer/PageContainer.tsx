import type { ReactNode } from "react";

import styles from "./PageContainer.module.scss";

type PageContainerProps = {
  children: ReactNode;
};

export function PageContainer({ children }: PageContainerProps) {
  return <main className={styles.page}>{children}</main>;
}
