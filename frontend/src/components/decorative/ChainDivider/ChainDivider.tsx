import styles from "./ChainDivider.module.scss";

type ChainDividerProps = {
  className?: string;
};

export function ChainDivider({ className = "" }: ChainDividerProps) {
  return <div aria-hidden="true" className={`${styles.divider} ${className}`.trim()} />;
}
