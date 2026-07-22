import type { MockAdminUser } from "@/types/admin";

import styles from "./AdminTopbar.module.scss";

type AdminTopbarProps = {
  user: MockAdminUser;
};

export function AdminTopbar({ user }: AdminTopbarProps) {
  return (
    <div className={styles.topbar}>
      <div>
        <p className={styles.eyebrow}>Mocked platform</p>
        <p className={styles.caption}>Gestão local sem backend</p>
      </div>
      <div className={styles.userBlock}>
        <p className={styles.userName}>{user.name}</p>
        <p className={styles.userMeta}>
          {user.role} / {user.email}
        </p>
      </div>
    </div>
  );
}
