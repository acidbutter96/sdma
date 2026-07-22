"use client";

import { Button } from "@/components/ui/Button/Button";

import styles from "./QuantitySelector.module.scss";

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 10,
  label = "Quantidade",
}: QuantitySelectorProps) {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <div className={styles.selector} aria-label={label}>
      <span className={styles.label}>{label}</span>
      <div className={styles.controls}>
        <Button
          aria-label="Diminuir quantidade"
          disabled={!canDecrease}
          variant="secondary"
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          -
        </Button>
        <span className={styles.value}>{value}</span>
        <Button
          aria-label="Aumentar quantidade"
          disabled={!canIncrease}
          variant="secondary"
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </Button>
      </div>
    </div>
  );
}
