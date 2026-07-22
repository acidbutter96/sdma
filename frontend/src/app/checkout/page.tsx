"use client";

import { useRouter } from "next/navigation";

import { CheckoutSummary } from "@/components/commerce/CheckoutSummary/CheckoutSummary";
import { CheckoutForm } from "@/components/forms/CheckoutForm/CheckoutForm";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { createMockOrder } from "@/features/checkout/services/mockCheckoutService";
import { routes } from "@/lib/routes";
import { cartStore } from "@/store/cart.store";
import { checkoutStore } from "@/store/checkout.store";

import styles from "./page.module.scss";

export default function CheckoutPage() {
  const router = useRouter();
  const cart = cartStore.useStore((state) => state);
  const draft = checkoutStore.useStore((state) => state.draft);

  if (cart.items.length === 0) {
    return (
      <PageContainer>
        <Card className={styles.emptyState}>
          <p className={styles.eyebrow}>Checkout</p>
          <h1 className={styles.title}>Seu carrinho está vazio</h1>
          <p className={styles.description}>
            Adicione peças ao carrinho antes de iniciar a confirmação mockada.
          </p>
          <TextButton href={routes.shop}>Voltar ao shop</TextButton>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.header}>
          <span className={styles.eyebrow}>Checkout</span>
          <h1 className={styles.title}>Confirmação local do pedido</h1>
          <p className={styles.description}>
            Sem pagamento real, sem autenticação e sem integração externa. O objetivo aqui é validar o fluxo e a estrutura de dados.
          </p>
        </section>

        <div className={styles.layout}>
          <Card className={styles.formPanel}>
            <CheckoutForm
              initialDraft={draft}
              onChange={(nextDraft) => checkoutStore.setDraft(nextDraft)}
              onSubmit={(nextDraft) => {
                const order = createMockOrder(nextDraft, cart.items);
                checkoutStore.setDraft(nextDraft);
                checkoutStore.setLastOrder(order);
                cartStore.clearCart();
                router.push(`${routes.checkout}/success`);
              }}
            />
          </Card>

          <CheckoutSummary
            items={cart.items}
            subtotalInCents={cart.subtotalInCents}
          />
        </div>
      </div>
    </PageContainer>
  );
}
