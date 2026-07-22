import type { SelectHTMLAttributes } from "react";

import styles from "./AdminSelect.module.scss";

type AdminSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: { label: string; value: string }[];
  error?: string;
};

export function AdminSelect({
  label,
  id,
  options,
  error,
  className = "",
  ...props
}: AdminSelectProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className={styles.field} htmlFor={fieldId}>
      <span className={styles.label}>{label}</span>
      <select id={fieldId} className={`${styles.select} ${className}`.trim()} {...props}>
        {options.map((option) => (
          <option key={`${option.value}-${option.label}`} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className={styles.error}>{error}</span> : null}
    </label>
  );
}
