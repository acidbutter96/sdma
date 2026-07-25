import { WireframeMetrics } from "@/components/common/WireframeMetrics/WireframeMetrics";

export function AtelierStats() {
  return (
    <WireframeMetrics
      items={[
        { value: "12", label: "Anos de atelier" },
        { value: "480+", label: "Peças sob medida entregues" },
        { value: "36h", label: "Tempo médio de resposta" },
        { value: "100%", label: "Acabamento manual" },
      ]}
    />
  );
}

export function CollectionSnapshot() {
  return (
    <WireframeMetrics
      items={[
        { value: "07", label: "Looks na coleção Penumbra" },
        { value: "3", label: "Tecidos exclusivos" },
      ]}
    />
  );
}
