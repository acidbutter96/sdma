"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

import { CartDrawer } from "@/components/commerce/CartDrawer/CartDrawer";
import { Button } from "@/components/ui/Button/Button";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { useMotionSettings } from "@/lib/motion/scroll";
import { easings } from "@/lib/motion/transitions";
import { mainNavigation, routes } from "@/lib/routes";
import { cartStore } from "@/store/cart.store";

import styles from "./Header.module.scss";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { prefersReducedMotion } = useMotionSettings();
  const cart = cartStore.useStore((state) => state);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={routes.home} className={styles.brand}>
          {prefersReducedMotion ? (
            <>
              <span className={styles.brandWord}>SDMA</span>
              <span className={styles.brandLine} aria-hidden="true" />
            </>
          ) : (
            <>
              <motion.span
                className={styles.brandWord}
                initial={{
                  opacity: 0,
                  y: 10,
                  letterSpacing: "0.28em",
                  filter: "blur(10px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  letterSpacing: "0.14em",
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.12,
                  ease: easings.atmospheric,
                }}
              >
                SDMA
              </motion.span>
              <motion.span
                aria-hidden="true"
                className={styles.brandLine}
                initial={{ opacity: 0, scaleX: 0.35 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.28,
                  ease: easings.atmospheric,
                }}
              />
            </>
          )}
        </Link>

        <Button
          aria-controls="primary-navigation"
          aria-expanded={isOpen}
          className={styles.menuButton}
          variant="secondary"
          onClick={() => setIsOpen((current) => !current)}
        >
          Menu
        </Button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${styles.nav} ${isOpen ? styles.navOpen : ""}`.trim()}
        >
          <ul className={styles.navigation}>
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <TextButton href={item.href}>{item.label}</TextButton>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.utilityLinks}>
          <button
            type="button"
            className={styles.cartTrigger}
            onClick={() => setIsCartOpen(true)}
          >
            CART {cart.totalItems > 0 ? `(${cart.totalItems})` : "(0)"}
          </button>

          <Link href={routes.shop} className={styles.enterLink}>
            ENTER
          </Link>
        </div>
      </div>

      <CartDrawer
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </header>
  );
}
