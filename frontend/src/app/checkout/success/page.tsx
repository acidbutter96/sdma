"use client";

import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { formatPrice } from "@/lib/money";
import { routes } from "@/lib/routes";
import { checkoutStore } from "@/store/checkout.store";

import styles from "./page.module.scss";

export default function CheckoutSuccessPage() {
  const order = checkoutStore.useStore((state) => state.lastOrder);

  return (
    <PageContainer>
      <Card className={styles.page}>
        <p className={styles.eyebrow}>Pedido confirmado</p>
        <h1 className={styles.title}>
          {order ? `Mock order ${order.code}` : "Pedido mockado registrado"}
        </h1>
        <p className={styles.description}>
          {order
            ? `Subtotal registrado: ${formatPrice(order.subtotalInCents)} para ${order.customerName}.`
            : "O carrinho foi encerrado localmente e o próximo passo seria conectar este fluxo ao backend."}
        </p>
        <div className={styles.nextSteps}>
          <p className={styles.step}>
            1. Revisar disponibilidade e acabamento.
          </p>
          <p className={styles.step}>
            2. Confirmar envio e pagamento em integração futura.
          </p>
          <p className={styles.step}>
            3. Manter a navegação editorial entre shop, archive e bespoke.
          </p>
        </div>
        <div className={styles.actions}>
          <TextButton href={routes.archive}>Voltar ao archive</TextButton>
          <TextButton href={routes.shop}>Voltar ao shop</TextButton>
        </div>
      </Card>
    </PageContainer>
  );
}
