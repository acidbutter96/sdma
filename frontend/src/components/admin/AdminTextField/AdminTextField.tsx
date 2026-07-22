import type { InputHTMLAttributes } from "react";

import styles from "./AdminTextField.module.scss";

type AdminTextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function AdminTextField({
  label,
  id,
  error,
  className = "",
  ...props
}: AdminTextFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className={styles.field} htmlFor={fieldId}>
      <span className={styles.label}>{label}</span>
      <input id={fieldId} className={`${styles.input} ${className}`.trim()} {...props} />
      {error ? <span className={styles.error}>{error}</span> : null}
    </label>
  );
}
