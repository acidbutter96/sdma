import Link from "next/link";

import { Price } from "@/components/commerce/Price/Price";
import { Card } from "@/components/ui/Card/Card";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { routes } from "@/lib/routes";

import styles from "./CartSummary.module.scss";

type CartSummaryProps = {
  totalItems: number;
  subtotalInCents: number;
  checkoutHref?: string;
  continueHref?: string;
  checkoutLabel?: string;
};

export function CartSummary({
  totalItems,
  subtotalInCents,
  checkoutHref = routes.checkout,
  continueHref = routes.shop,
  checkoutLabel = "Ir para checkout",
}: CartSummaryProps) {
  return (
    <Card className={styles.summary}>
      <p className={styles.eyebrow}>Resumo</p>
      <div className={styles.row}>
        <span>Itens</span>
        <strong>{totalItems}</strong>
      </div>
      <div className={styles.row}>
        <span>Subtotal</span>
        <Price valueInCents={subtotalInCents} />
      </div>
      <p className={styles.note}>
        Checkout mockado, sem pagamento real. A próxima camada vai conectar isso ao backend.
      </p>
      <div className={styles.actions}>
        <Link href={checkoutHref} className={styles.primaryLink}>
          {checkoutLabel}
        </Link>
        <TextButton href={continueHref}>Continuar explorando</TextButton>
      </div>
    </Card>
  );
}
