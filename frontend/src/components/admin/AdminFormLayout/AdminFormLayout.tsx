import type { FormHTMLAttributes, ReactNode } from "react";

import styles from "./AdminFormLayout.module.scss";

type AdminFormLayoutProps = FormHTMLAttributes<HTMLFormElement> & {
  title: string;
  description: string;
  actions?: ReactNode;
};

export function AdminFormLayout({
  title,
  description,
  actions,
  children,
  className = "",
  ...props
}: AdminFormLayoutProps) {
  return (
    <form className={`${styles.form} ${className}`.trim()} {...props}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.body}>{children}</div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </form>
  );
}
