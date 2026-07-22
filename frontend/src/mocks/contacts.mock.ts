import type { ContactMessage } from "@/types/contact";

export const contactsMock: ContactMessage[] = [
  {
    id: "contact-001",
    name: "Bia Costa",
    email: "bia@example.com",
    instagram: "@bia.costta",
    category: "editorial",
    subject: "Editorial com couro vermelho",
    message: "Quero entender disponibilidade para editorial em julho com styling completo.",
    status: "new",
    internalNotes: [],
    createdAt: "2026-06-16T10:00:00.000Z",
  },
  {
    id: "contact-002",
    name: "Rafa Dias",
    email: "rafa@example.com",
    category: "product_inquiry",
    subject: "Harness cromado disponível?",
    message: "Gostaria de saber se existe reposição ou variação sob medida do harness cromado.",
    status: "in_progress",
    internalNotes: [
      {
        id: "contact-note-001",
        body: "Responder com caminho para bespoke e prazo estimado.",
        createdAt: "2026-06-16T11:00:00.000Z",
        author: "Caio Editorial",
      },
    ],
    createdAt: "2026-06-16T09:30:00.000Z",
  },
  {
    id: "contact-003",
    name: "Nina Flux",
    email: "nina@example.com",
    category: "collaboration",
    subject: "Colab para campanha performática",
    message: "Tenho interesse em uma colaboração para figurino e direção visual.",
    status: "read",
    internalNotes: [],
    createdAt: "2026-06-15T19:30:00.000Z",
  },
];
