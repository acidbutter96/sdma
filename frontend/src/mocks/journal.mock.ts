import type { JournalPost } from "@/types/journal";

export const journalMock: JournalPost[] = [
  {
    id: "journal-1",
    slug: "como-a-sdma-nasceu",
    title: "Como a SDMA nasceu",
    excerpt:
      "Do experimento com couro e ferragens ao nascimento de uma linguagem própria.",
    category: "ORIGIN",
    coverImage: "/journal/on-preservation.jpg",
    publishedAt: "2026-06-15",
    content:
      "Um texto de origem para explicar como couro, ferragens e direção de corpo se tornaram linguagem autoral.",
    publishStatus: "published",
  },
  {
    id: "journal-2",
    slug: "atelier-e-materia",
    title: "Atelier e matéria",
    excerpt:
      "Spikes, correntes, cortes, medidas e acabamento como parte do manifesto.",
    category: "PROCESS",
    coverImage: "/journal/matter-and-ritual.jpg",
    publishedAt: "2026-06-10",
    content:
      "Uma leitura de processo que costura materiais, corte, construção e acabamento como parte da narrativa.",
    publishStatus: "published",
  },
  {
    id: "journal-3",
    slug: "noite-palco-e-corpo",
    title: "Noite, palco e corpo",
    excerpt:
      "A relação com drag, club culture, performance e moda underground.",
    category: "CULTURE",
    coverImage: "/journal/noite-palco-e-corpo.jpg",
    publishedAt: "2026-06-08",
    content:
      "Uma entrada sobre noite, palco, performance e presença corporal dentro do universo SDMA.",
    publishStatus: "draft",
  },
];
