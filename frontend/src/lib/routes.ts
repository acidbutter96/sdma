export const routes = {
  home: "/",
  manifesto: "/manifesto",
  about: "/about",
  collections: "/collections",
  editorials: "/editorials",
  atelier: "/atelier",
  archive: "/archive",
  journal: "/journal",
  bespoke: "/bespoke",
  contact: "/contact",
  shop: "/shop",
  cart: "/cart",
  checkout: "/checkout",
  events: "/events",
} as const;

export const mainNavigation = [
  { label: "MANIFESTO", href: routes.manifesto },
  { label: "JOURNAL", href: routes.journal },
  { label: "COLLECTIONS", href: routes.collections },
  { label: "ARCHIVE", href: routes.archive },
  { label: "BESPOKE", href: routes.bespoke },
  { label: "SHOP", href: routes.shop },
  { label: "CONTACT", href: routes.contact },
];
