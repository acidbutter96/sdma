# Goal 1 — Frontend Main Structure

## Objective

Create the initial frontend structure for the SDMA/Sodoma project using Next.js.

This goal is focused only on project structure, routing, mocked data, component organization, SCSS architecture, and page placeholders.

No visual style, no final UI, no animations, no admin, and no backend integration should be implemented yet.

---

# Tech Stack

* Next.js 16.2.9
* TypeScript
* SCSS Modules
* Sass
* ESLint
* Prettier

---

# Rules

## Must Have

* Use App Router
* Use `src/` folder
* Follow the official Next.js project structure
* Keep routes inside `src/app`
* Keep reusable code outside route files
* Use mocked data only
* Create placeholder pages
* Create typed domain models
* Create reusable components
* Each component must have its own SCSS Module file
* Create a global SCSS file for application-wide styles
* Prepare the project for future backend integration

## Must Not Have

* No Tailwind
* No styled-components
* No UI library
* No final design
* No animations
* No Framer Motion yet
* No GSAP yet
* No admin pages yet
* No authentication
* No API integration
* No backend calls
* No payments
* No upload

---

# Expected Structure

```txt
frontend/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── manifesto/
│   │   │   └── page.tsx
│   │   ├── collections/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── archive/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── journal/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── bespoke/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── shop/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header/
│   │   │   │   ├── Header.tsx
│   │   │   │   └── Header.module.scss
│   │   │   └── Footer/
│   │   │       ├── Footer.tsx
│   │   │       └── Footer.module.scss
│   │   │
│   │   └── common/
│   │       ├── PageTitle/
│   │       │   ├── PageTitle.tsx
│   │       │   └── PageTitle.module.scss
│   │       └── PlaceholderSection/
│   │           ├── PlaceholderSection.tsx
│   │           └── PlaceholderSection.module.scss
│   │
│   ├── features/
│   │   ├── artifacts/
│   │   ├── collections/
│   │   ├── journal/
│   │   ├── bespoke/
│   │   ├── contact/
│   │   └── shop/
│   │
│   ├── mocks/
│   │   ├── artifacts.mock.ts
│   │   ├── collections.mock.ts
│   │   ├── journal.mock.ts
│   │   ├── editorials.mock.ts
│   │   ├── bespoke.mock.ts
│   │   └── products.mock.ts
│   │
│   ├── types/
│   │   ├── artifact.ts
│   │   ├── collection.ts
│   │   ├── journal.ts
│   │   ├── editorial.ts
│   │   ├── bespoke.ts
│   │   └── product.ts
│   │
│   ├── lib/
│   │   ├── routes.ts
│   │   ├── seo.ts
│   │   └── mock-utils.ts
│   │
│   └── styles/
│       └── globals.scss
│
├── next.config.ts
├── package.json
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

---

# Routes

## Public Routes

```txt
/
/manifesto
/collections
/collections/[slug]
/archive
/archive/[slug]
/journal
/journal/[slug]
/bespoke
/contact
/shop
/shop/[slug]
```

---

# Pages Required

Each page must exist and render a simple placeholder.

Example:

```tsx
export default function ManifestoPage() {
  return (
    <main>
      <h1>Manifesto</h1>
      <p>Placeholder page for the SDMA manifesto.</p>
    </main>
  );
}
```

---

# Mock Data

Create mocked data with realistic fields, but no final copywriting yet.

## Artifacts

```ts
export type ArtifactStatus =
  | "available"
  | "bespoke"
  | "unique_piece"
  | "archived"
  | "sold_out";

export type Artifact = {
  id: string;
  slug: string;
  name: string;
  description: string;
  materials: string[];
  collectionSlug: string;
  year: number;
  status: ArtifactStatus;
  images: string[];
};
```

## Collections

```ts
export type Collection = {
  id: string;
  slug: string;
  name: string;
  description: string;
  coverImage: string;
};
```

## Journal

```ts
export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishedAt: string;
};
```

## Products

```ts
export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceInCents: number;
  images: string[];
  available: boolean;
};
```

---

# Components Required

## Layout

### Header

Files:

```txt
Header/
├── Header.tsx
└── Header.module.scss
```

### Footer

Files:

```txt
Footer/
├── Footer.tsx
└── Footer.module.scss
```

## Common

### PageTitle

Files:

```txt
PageTitle/
├── PageTitle.tsx
└── PageTitle.module.scss
```

### PlaceholderSection

Files:

```txt
PlaceholderSection/
├── PlaceholderSection.tsx
└── PlaceholderSection.module.scss
```

All components must be intentionally simple.

No final visual design should be added in this goal.

---

# Styling

## Global Styles

Create a global SCSS file:

```txt
src/styles/globals.scss
```

Import it in the root layout.

The global stylesheet should contain only foundational styles required by the application.

Example:

```scss
* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
}
```

## Component Styles

Every component must have its own SCSS Module file.

Example:

```tsx
import styles from "./Header.module.scss";

export function Header() {
  return <header className={styles.header}>Header</header>;
}
```

```scss
.header {
}
```

Rules:

* Use SCSS Modules for component styles
* Keep styles minimal
* No design system yet
* No color tokens yet
* No brand styling yet
* No animations yet
* No responsive design implementation yet
* No visual polish yet

The purpose is only to establish the styling architecture for future goals.

---

# Admin

Admin must not be implemented in this goal.

Admin will be a later goal after the public structure is complete.

---

# Acceptance Criteria

The goal is complete when:

* Project runs with Next.js 16.2.9
* TypeScript is configured
* SCSS is configured
* Global SCSS is configured
* SCSS Modules are configured
* All public routes exist
* Dynamic routes exist
* Placeholder pages render
* Mock data exists
* Domain types exist
* Header and Footer exist
* Every component has its own SCSS Module file
* Global styles are imported in the root layout
* No backend is required
* No admin is implemented
* No final styling is implemented
* No Tailwind is installed
