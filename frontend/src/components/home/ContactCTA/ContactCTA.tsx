import { WireframeCallout } from "@/components/common/WireframeCallout/WireframeCallout";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { routes } from "@/lib/routes";

export function ContactCTA() {
  return (
    <WireframeSection
      eyebrow="Contact"
      title="CONTACT"
      description="Para colabs, editoriais, artistas, performers e pedidos especiais. Contato direto por formulário, WhatsApp e Instagram."
    >
      <WireframeCallout
        title="Contato direto"
        body="Uma camada de contato rápida para colaborações, editoriais, artistas e pedidos especiais."
        actionLabel="ABRIR CONTATO"
        actionHref={routes.contact}
      />
    </WireframeSection>
  );
}
