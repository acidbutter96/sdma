import { InvertedCross } from "../InvertedCross/InvertedCross";
import { Pentagram } from "../Pentagram/Pentagram";
import styles from "./OccultSeparator.module.scss";

type OccultSeparatorProps = {
  className?: string;
};

export function OccultSeparator({ className = "" }: OccultSeparatorProps) {
  return (
    <div aria-hidden="true" className={`${styles.separator} ${className}`.trim()}>
      <span className={styles.line} />
      <Pentagram size={28} />
      <InvertedCross size={28} />
      <span className={styles.line} />
    </div>
  );
}
