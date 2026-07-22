"use client";

import { Button } from "@/components/ui/Button/Button";

import styles from "./AdminImageUrlList.module.scss";

type AdminImageUrlListProps = {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
};

export function AdminImageUrlList({
  label,
  value,
  onChange,
}: AdminImageUrlListProps) {
  const nextValue = value.length > 0 ? value : [""];

  return (
    <div className={styles.field}>
      <span className={styles.label}>{label}</span>
      <div className={styles.list}>
        {nextValue.map((entry, index) => (
          <div key={`image-url-${index}`} className={styles.row}>
            <input
              className={styles.input}
              type="url"
              value={entry}
              placeholder="https://..."
              onChange={(event) =>
                onChange(
                  nextValue.map((current, currentIndex) =>
                    currentIndex === index ? event.target.value : current,
                  ),
                )
              }
            />
            <Button
              variant="ghost"
              onClick={() =>
                onChange(nextValue.filter((_, currentIndex) => currentIndex !== index))
              }
            >
              Remover
            </Button>
          </div>
        ))}
      </div>
      <Button variant="secondary" onClick={() => onChange([...nextValue, ""])}>
        Adicionar URL
      </Button>
    </div>
  );
}
