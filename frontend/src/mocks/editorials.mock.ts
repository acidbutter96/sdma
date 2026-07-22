import type { Editorial } from "@/types/editorial";

export const editorialsMock: Editorial[] = [
  {
    id: "editorial-1",
    slug: "como-a-sdma-nasceu",
    title: "Como a SDMA nasceu",
    summary:
      "Do experimento com couro e ferragens ao nascimento de uma linguagem própria.",
    coverImage: "/editorials/house-of-ashes.jpg",
    publishedAt: "2026-06-01",
  },
  {
    id: "editorial-2",
    slug: "atelier-e-materia",
    title: "Atelier e matéria",
    summary:
      "Spikes, correntes, cortes, medidas e acabamento como parte do manifesto.",
    coverImage: "/editorials/atelier-e-materia.jpg",
    publishedAt: "2026-05-18",
  },
  {
    id: "editorial-3",
    slug: "noite-palco-e-corpo",
    title: "Noite, palco e corpo",
    summary:
      "A relação com drag, club culture, performance e moda underground.",
    coverImage: "/editorials/noite-palco-e-corpo.jpg",
    publishedAt: "2026-05-02",
  },
];
