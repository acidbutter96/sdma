import styles from "./AdminStatusBadge.module.scss";

type AdminStatusBadgeProps = {
  status: string;
};

export function AdminStatusBadge({ status }: AdminStatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[status] ?? ""}`.trim()}>
      {status.replace(/_/g, " ")}
    </span>
  );
}
