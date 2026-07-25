import { Select } from "@/components/ui/Select/Select";

const sizes = [
  { label: "PP", value: "pp" },
  { label: "P", value: "p" },
  { label: "M", value: "m" },
  { label: "G", value: "g" },
  { label: "GG", value: "gg" },
];

export function Default() {
  return <Select label="Tamanho" options={sizes} defaultValue="m" />;
}

export function Disabled() {
  return <Select label="Tamanho" options={sizes} defaultValue="m" disabled />;
}
