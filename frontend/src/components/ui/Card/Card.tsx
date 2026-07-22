import type { HTMLAttributes, ReactNode } from "react";

import styles from "./Card.module.scss";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "div" | "section";
  children: ReactNode;
};

export function Card({
  as: Component = "article",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <Component className={`${styles.card} ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
