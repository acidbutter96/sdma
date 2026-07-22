import styles from "./WireframeSplit.module.scss";

type WireframeSplitProps = {
  leftTitle: string;
  leftBody: string;
  rightTitle: string;
  rightBody: string;
};

export function WireframeSplit({
  leftTitle,
  leftBody,
  rightTitle,
  rightBody,
}: WireframeSplitProps) {
  return (
    <div className={styles.split}>
      <div className={styles.panel}>
        <h3 className={styles.title}>{leftTitle}</h3>
        <p className={styles.body}>{leftBody}</p>
      </div>
      <div className={styles.panel}>
        <h3 className={styles.title}>{rightTitle}</h3>
        <p className={styles.body}>{rightBody}</p>
      </div>
    </div>
  );
}
