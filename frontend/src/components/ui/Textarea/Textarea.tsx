import type { TextareaHTMLAttributes } from "react";

import styles from "./Textarea.module.scss";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export function Textarea({
  id,
  label,
  className = "",
  ...props
}: TextareaProps) {
  const textareaId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className={styles.field} htmlFor={textareaId}>
      <span className={styles.label}>{label}</span>
      <textarea
        id={textareaId}
        className={`${styles.textarea} ${className}`.trim()}
        {...props}
      />
    </label>
  );
}
