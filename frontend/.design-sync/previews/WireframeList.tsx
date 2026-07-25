import { WireframeList } from "@/components/common/WireframeList/WireframeList";
import { Surface } from "./_Surface";

export function CareInstructions() {
  return (
    <Surface>
    <WireframeList
      items={[
        {
          meta: "01",
          title: "Lavagem a seco apenas",
          body: "Evite água e detergentes comuns; leve a peça a uma lavanderia especializada em couro e lã.",
        },
        {
          meta: "02",
          title: "Armazenamento em cabide forrado",
          body: "Guarde longe da luz direta, em cabide acolchoado, para preservar o caimento do ombro.",
        },
        {
          meta: "03",
          title: "Ferragens e metais",
          body: "Limpe fivelas e ilhoses com pano seco; nunca use produtos abrasivos sobre o acabamento envelhecido.",
        },
      ]}
    />
    </Surface>
  );
}

export function OrderMilestones() {
  return (
    <Surface>
    <WireframeList
      items={[
        {
          title: "Briefing recebido",
          body: "Sua solicitação de peça sob medida foi registrada pela equipe do atelier.",
        },
        {
          title: "Prova de molde",
          body: "Agendamento da primeira prova para ajuste de caimento e estrutura.",
        },
        {
          title: "Acabamento final",
          body: "Últimos retoques manuais antes do envio ou retirada em atelier.",
        },
      ]}
    />
    </Surface>
  );
}
