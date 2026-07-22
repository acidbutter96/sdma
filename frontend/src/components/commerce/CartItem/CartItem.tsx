"use client";

import type { CartItem as CartItemType } from "@/types/cart";

import { Price } from "@/components/commerce/Price/Price";
import { QuantitySelector } from "@/components/commerce/QuantitySelector/QuantitySelector";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";

import styles from "./CartItem.module.scss";

type CartItemProps = {
  item: CartItemType;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
  return (
    <Card className={styles.item}>
      <div className={styles.media} aria-hidden="true" />
      <div className={styles.copy}>
        <p className={styles.name}>{item.name}</p>
        <p className={styles.slug}>{item.slug}</p>
        <Price valueInCents={item.priceInCents} />
      </div>
      <div className={styles.actions}>
        <QuantitySelector
          label="Quantidade no carrinho"
          value={item.quantity}
          onChange={onQuantityChange}
        />
        <Button variant="ghost" onClick={onRemove}>
          Remover
        </Button>
      </div>
    </Card>
  );
}
