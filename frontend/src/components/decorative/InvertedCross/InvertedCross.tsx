import styles from "./InvertedCross.module.scss";

type InvertedCrossProps = {
  className?: string;
  size?: number;
};

export function InvertedCross({
  className = "",
  size = 80,
}: InvertedCrossProps) {
  return (
    <svg
      aria-hidden="true"
      className={`${styles.symbol} ${className}`.trim()}
      fill="none"
      viewBox="0 0 40 100"
      width={size * 0.4}
      height={size}
    >
      <rect x="17" y="0" width="6" height="100" rx="3" fill="currentColor" />
      <rect x="0" y="58" width="40" height="6" rx="3" fill="currentColor" />
    </svg>
  );
}
