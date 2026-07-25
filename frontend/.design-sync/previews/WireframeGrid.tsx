import { WireframeGrid } from "@/components/common/WireframeGrid/WireframeGrid";

export function AtelierServices() {
  return (
    <WireframeGrid
      items={[
        {
          meta: "Servico 01",
          title: "Alfaiataria sob medida",
          body: "Peças construídas a partir do seu corpo, com provas em atelier e acabamento inteiramente à mão.",
          href: "/atelier/alfaiataria",
          linkLabel: "Conhecer o processo",
        },
        {
          meta: "Servico 02",
          title: "Restauro de peças de arquivo",
          body: "Recuperação de casacos e vestidos de época, preservando a estrutura original e a memória da peça.",
          href: "/atelier/restauro",
          linkLabel: "Solicitar avaliação",
        },
        {
          meta: "Servico 03",
          title: "Consultoria de guarda-roupa",
          body: "Curadoria individual para construir um armário autoral, coeso com a temporada e com o corpo.",
          href: "/atelier/consultoria",
          linkLabel: "Agendar sessão",
        },
      ]}
    />
  );
}

export function EditorialHighlights() {
  return (
    <WireframeGrid
      items={[
        {
          title: "Coleção Penumbra",
          body: "Silhuetas escuras em lã fria e couro escovado, fotografadas ao amanhecer em Sao Paulo.",
        },
        {
          title: "Diário de Costura",
          body: "Bastidores do atelier: moldes, alinhavos e as mãos por trás de cada peça numerada.",
        },
      ]}
    />
  );
}
