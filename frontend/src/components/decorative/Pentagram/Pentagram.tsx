import styles from "./Pentagram.module.scss";

type PentagramProps = {
  className?: string;
  size?: number;
};

export function Pentagram({ className = "", size = 80 }: PentagramProps) {
  return (
    <svg
      aria-hidden="true"
      className={`${styles.symbol} ${className}`.trim()}
      fill="none"
      viewBox="0 0 100 100"
      width={size}
      height={size}
    >
      <circle cx="50" cy="50" r="47" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M50 10 61 40 92 40 67 58 77 88 50 69 23 88 33 58 8 40 39 40 50 10Z"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  );
}
