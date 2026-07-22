"use client";

import Link from "next/link";

import { Price } from "@/components/commerce/Price/Price";
import { Button } from "@/components/ui/Button/Button";
import { routes } from "@/lib/routes";
import type { CartState } from "@/types/cart";

import styles from "./CartDrawer.module.scss";

type CartDrawerProps = {
  cart: CartState;
  isOpen: boolean;
  onClose: () => void;
};

export function CartDrawer({ cart, isOpen, onClose }: CartDrawerProps) {
  return (
    <div
      aria-hidden={!isOpen}
      className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ""}`.trim()}
    >
      <aside className={styles.drawer} aria-label="Mini carrinho">
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Carrinho</p>
            <p className={styles.copy}>{cart.totalItems} itens em estado local</p>
          </div>
          <Button variant="ghost" onClick={onClose}>
            Fechar
          </Button>
        </div>

        <div className={styles.list}>
          {cart.items.length > 0 ? (
            cart.items.map((item) => (
              <div key={item.productId} className={styles.item}>
                <div>
                  <p className={styles.name}>{item.name}</p>
                  <p className={styles.copy}>{item.quantity} x {item.slug}</p>
                </div>
                <Price valueInCents={item.priceInCents * item.quantity} />
              </div>
            ))
          ) : (
            <p className={styles.copy}>
              Nenhuma peça foi adicionada ainda. Use o archive ou o shop para iniciar o carrinho.
            </p>
          )}
        </div>

        <div className={styles.footer}>
          <div className={styles.total}>
            <span>Subtotal</span>
            <Price valueInCents={cart.subtotalInCents} />
          </div>
          <div className={styles.actions}>
            <Link href={routes.cart} className={styles.primaryLink} onClick={onClose}>
              Abrir carrinho
            </Link>
            <Link href={routes.checkout} className={styles.secondaryLink} onClick={onClose}>
              Checkout mockado
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
