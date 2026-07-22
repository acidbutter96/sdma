import type { TextareaHTMLAttributes } from "react";

import styles from "./AdminTextarea.module.scss";

type AdminTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function AdminTextarea({
  label,
  id,
  error,
  className = "",
  ...props
}: AdminTextareaProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className={styles.field} htmlFor={fieldId}>
      <span className={styles.label}>{label}</span>
      <textarea id={fieldId} className={`${styles.textarea} ${className}`.trim()} {...props} />
      {error ? <span className={styles.error}>{error}</span> : null}
    </label>
  );
}
