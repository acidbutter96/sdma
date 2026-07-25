import { BespokeForm } from "@/components/forms/BespokeForm/BespokeForm";

export function Empty() {
  return (
    <BespokeForm
      initialDraft={{
        name: "",
        email: "",
        pieceType: "harness",
        budgetRange: "not_sure",
        description: "",
      }}
      onChange={() => {}}
      onSubmit={() => {}}
    />
  );
}

export function Prefilled() {
  return (
    <BespokeForm
      initialDraft={{
        name: "Isadora Vasconcelos",
        email: "isadora.v@studiovasco.com",
        phone: "+55 11 97777-4410",
        instagram: "@isadora.vasco",
        city: "Sao Paulo",
        pieceType: "corset",
        budgetRange: "1000_2000",
        description:
          "Corset estruturado em couro escovado preto, com ilhoses envelhecidos e forro em seda, para usar sobre um casaco longo em um editorial de inverno.",
        referenceLinks: [
          "https://instagram.com/p/atelier-ref-01",
          "https://pinterest.com/pin/corset-couro-envelhecido",
        ],
      }}
      onChange={() => {}}
      onSubmit={() => {}}
    />
  );
}
