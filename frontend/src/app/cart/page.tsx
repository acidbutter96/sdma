"use client";

import { CartItem } from "@/components/commerce/CartItem/CartItem";
import { CartSummary } from "@/components/commerce/CartSummary/CartSummary";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { routes } from "@/lib/routes";
import { cartStore } from "@/store/cart.store";

import styles from "./page.module.scss";

export default function CartPage() {
  const cart = cartStore.useStore((state) => state);

  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.header}>
          <span className={styles.eyebrow}>Cart</span>
          <h1 className={styles.title}>Carrinho local</h1>
          <p className={styles.description}>
            Esta etapa organiza seleção, quantidade e subtotal sem backend, sem login e sem pagamento real.
          </p>
        </section>

        {cart.items.length > 0 ? (
          <div className={styles.layout}>
            <div className={styles.items}>
              {cart.items.map((item) => (
                <CartItem
                  key={item.productId}
                  item={item}
                  onQuantityChange={(quantity) =>
                    cartStore.updateQuantity(item.productId, quantity)
                  }
                  onRemove={() => cartStore.removeItem(item.productId)}
                />
              ))}
            </div>
            <CartSummary
              totalItems={cart.totalItems}
              subtotalInCents={cart.subtotalInCents}
            />
          </div>
        ) : (
          <Card className={styles.emptyState}>
            <p className={styles.eyebrow}>Empty cart</p>
            <h2 className={styles.emptyTitle}>Nenhuma peça foi adicionada</h2>
            <p className={styles.description}>
              Volte ao shop ou ao archive para iniciar a seleção antes do checkout mockado.
            </p>
            <div className={styles.emptyActions}>
              <TextButton href={routes.shop}>Voltar ao shop</TextButton>
              <TextButton href={routes.archive}>Explorar archive</TextButton>
            </div>
          </Card>
        )}
      </div>
    </PageContainer>
  );
}
