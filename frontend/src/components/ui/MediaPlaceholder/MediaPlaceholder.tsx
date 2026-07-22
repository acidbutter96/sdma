import styles from "./MediaPlaceholder.module.scss";

type MediaPlaceholderProps = {
  className?: string;
  label: string;
};

export function MediaPlaceholder({
  className = "",
  label,
}: MediaPlaceholderProps) {
  return (
    <div
      className={`${styles.media} ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      <span className={styles.crossVertical} />
      <span className={styles.crossHorizontal} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
