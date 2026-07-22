import styles from "./SpikesDivider.module.scss";

type SpikesDividerProps = {
  className?: string;
  count?: number;
};

export function SpikesDivider({
  className = "",
  count = 8,
}: SpikesDividerProps) {
  return (
    <div aria-hidden="true" className={`${styles.divider} ${className}`.trim()}>
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} className={styles.spike} />
      ))}
    </div>
  );
}
