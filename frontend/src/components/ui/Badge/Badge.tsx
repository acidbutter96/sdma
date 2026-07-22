import type { ArtifactStatus } from "@/types/artifact";

import styles from "./Badge.module.scss";

type BadgeVariant = ArtifactStatus | "default";

type BadgeProps = {
  children: string;
  variant?: BadgeVariant;
};

export function Badge({ children, variant = "default" }: BadgeProps) {
  const variantClass = styles[variant] ?? "";

  return <span className={`${styles.badge} ${variantClass}`.trim()}>{children}</span>;
}
