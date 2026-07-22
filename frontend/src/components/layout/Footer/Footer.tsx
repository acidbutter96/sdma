import Link from "next/link";

import { ChainDivider } from "@/components/decorative/ChainDivider/ChainDivider";
import { mainNavigation, routes } from "@/lib/routes";

import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <ChainDivider />
      <div className={styles.grid}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>SDMA</p>
          <p className={styles.manifesto}>Crafted in Brazil.</p>
        </div>

        <div>
          <p className={styles.heading}>NAVIGATION</p>
          <ul className={styles.list}>
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>SOCIAL</p>
          <ul className={styles.list}>
            <li>
              <Link href={routes.contact}>Instagram</Link>
            </li>
            <li>
              <Link href={routes.editorials}>Editorial</Link>
            </li>
            <li>
              <Link href={routes.archive}>Archive</Link>
            </li>
            <li>
              <Link href={routes.bespoke}>Bespoke</Link>
            </li>
            <li>
              <Link href={routes.contact}>Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className={styles.heading}>LEGAL</p>
          <p className={styles.legal}>Privacy / terms / policy.</p>
        </div>
      </div>
    </footer>
  );
}
