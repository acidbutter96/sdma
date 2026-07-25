import { CheckoutForm } from "@/components/forms/CheckoutForm/CheckoutForm";

export function Empty() {
  return (
    <CheckoutForm
      initialDraft={{ customer: { name: "", email: "" } }}
      onChange={() => {}}
      onSubmit={() => {}}
    />
  );
}

export function Prefilled() {
  return (
    <CheckoutForm
      initialDraft={{
        customer: {
          name: "Marina Alcantara",
          email: "marina@sdma.studio",
          phone: "+55 11 98888-2222",
          instagram: "@marina.alc",
        },
        address: {
          zipCode: "01310-100",
          street: "Av. Paulista",
          number: "1578",
          complement: "Apto 92",
          neighborhood: "Bela Vista",
          city: "Sao Paulo",
          state: "SP",
        },
        notes: "Embalar para presente, entrega apos as 19h.",
      }}
      onChange={() => {}}
      onSubmit={() => {}}
    />
  );
}
