import { Price } from "@/components/commerce/Price/Price";
import { Card } from "@/components/ui/Card/Card";
import type { CartItem } from "@/types/cart";

import styles from "./CheckoutSummary.module.scss";

type CheckoutSummaryProps = {
  items: CartItem[];
  subtotalInCents: number;
};

export function CheckoutSummary({
  items,
  subtotalInCents,
}: CheckoutSummaryProps) {
  return (
    <Card className={styles.summary}>
      <p className={styles.eyebrow}>Resumo do pedido</p>
      <div className={styles.items}>
        {items.map((item) => (
          <div key={item.productId} className={styles.item}>
            <div>
              <p className={styles.name}>{item.name}</p>
              <p className={styles.meta}>
                {item.quantity} x <Price valueInCents={item.priceInCents} />
              </p>
            </div>
            <Price valueInCents={item.priceInCents * item.quantity} />
          </div>
        ))}
      </div>
      <div className={styles.total}>
        <span>Subtotal</span>
        <Price valueInCents={subtotalInCents} />
      </div>
    </Card>
  );
}
