import { WireframeCallout } from "@/components/common/WireframeCallout/WireframeCallout";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { routes } from "@/lib/routes";

export function BespokeCTA() {
  return (
    <WireframeSection
      eyebrow="Bespoke"
      title="BESPOKE CUSTOM CREATIONS"
      description="Sistema para encomendas de peças únicas: performance, editorial, drag, festa, palco ou uso pessoal. O formulário captura referência visual, orçamento, prazo e tipo da peça para virar pedido no painel interno."
    >
      <WireframeCallout
        title="INITIATE THE RITUAL"
        body="Harness, coleira, headpiece e corset entram aqui como caminhos diretos para a encomenda sob medida."
        actionLabel="ENCOMENDAR"
        actionHref={routes.bespoke}
      />
    </WireframeSection>
  );
}
