import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./TextButton.module.scss";

type TextButtonProps = {
  children: ReactNode;
  href: string;
  className?: string;
};

export function TextButton({
  children,
  href,
  className = "",
}: TextButtonProps) {
  return (
    <Link href={href} className={`${styles.link} ${className}`.trim()}>
      {children}
    </Link>
  );
}
