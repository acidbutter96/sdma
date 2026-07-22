import { formatPrice } from "@/lib/money";

import styles from "./Price.module.scss";

type PriceProps = {
  valueInCents: number;
  fallbackLabel?: string;
  className?: string;
};

export function Price({
  valueInCents,
  fallbackLabel = "Sob consulta",
  className = "",
}: PriceProps) {
  return (
    <span className={`${styles.price} ${className}`.trim()}>
      {valueInCents > 0 ? formatPrice(valueInCents) : fallbackLabel}
    </span>
  );
}
