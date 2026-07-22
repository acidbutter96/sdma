import styles from "./PlaceholderSection.module.scss";

type PlaceholderSectionProps = {
  label: string;
  body: string;
};

export function PlaceholderSection({
  label,
  body,
}: PlaceholderSectionProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.label}>{label}</h2>
      <p className={styles.body}>{body}</p>
    </section>
  );
}
