import Link from "next/link";

import styles from "./AdminTableActions.module.scss";

type AdminTableActionsProps = {
  editHref?: string;
  viewHref?: string;
  onDelete?: () => void;
};

export function AdminTableActions({
  editHref,
  viewHref,
  onDelete,
}: AdminTableActionsProps) {
  return (
    <div className={styles.actions}>
      {viewHref ? <Link href={viewHref}>View</Link> : null}
      {editHref ? <Link href={editHref}>Edit</Link> : null}
      {onDelete ? (
        <button type="button" onClick={onDelete}>
          Delete
        </button>
      ) : null}
    </div>
  );
}
