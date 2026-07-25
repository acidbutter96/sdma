import { WireframeSplit } from "@/components/common/WireframeSplit/WireframeSplit";

export function AtelierVsReadyToWear() {
  return (
    <WireframeSplit
      leftTitle="Sob medida"
      leftBody="Provas em atelier, ajuste ao corpo e escolha pessoal de tecido e ferragem. Prazo médio de seis semanas."
      rightTitle="Pronta-entrega"
      rightBody="Peças de coleção em tamanhos padrão, prontas para envio imediato a partir de nosso estoque em Sao Paulo."
    />
  );
}

export function ProcessOverview() {
  return (
    <WireframeSplit
      leftTitle="Antes"
      leftBody="Croqui, seleção de tecido bruto e a primeira conversa sobre a ocasião da peça."
      rightTitle="Depois"
      rightBody="Peça finalizada, forrada e com acabamento manual, pronta para retirada em atelier."
    />
  );
}
