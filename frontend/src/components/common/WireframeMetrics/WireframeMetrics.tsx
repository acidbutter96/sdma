import styles from "./WireframeMetrics.module.scss";

type WireframeMetric = {
  value: string;
  label: string;
};

type WireframeMetricsProps = {
  items: WireframeMetric[];
};

export function WireframeMetrics({ items }: WireframeMetricsProps) {
  return (
    <div className={styles.metrics}>
      {items.map((item) => (
        <div key={`${item.value}-${item.label}`} className={styles.metric}>
          <p className={styles.value}>{item.value}</p>
          <p className={styles.label}>{item.label}</p>
        </div>
      ))}
    </div>
  );
}
