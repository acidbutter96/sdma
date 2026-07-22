import styles from "./AdminSearchInput.module.scss";

type AdminSearchInputProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function AdminSearchInput({
  label = "Buscar",
  value,
  onChange,
  placeholder = "Buscar...",
}: AdminSearchInputProps) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      <input
        className={styles.input}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
