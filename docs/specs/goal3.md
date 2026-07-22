# Goal 3 — SDMA Visual Foundation

## Objective

Implement the first visual layer of the SDMA/Sodoma frontend.

This goal introduces the brand visual foundation, design tokens, SCSS architecture, typography, colors, spacing, reusable UI primitives, and basic responsive layout.

This is not the final cinematic version yet.

No advanced animations.

No GSAP.

No complex scroll storytelling.

The objective is to turn the wireframes into a visually coherent dark editorial interface.

---

# Visual Direction

The interface must feel like:

```txt
Dark Luxury

Underground Fashion

Ritual Aesthetic

Industrial

Leather

Metal

Editorial

Cult Brand
```

The site must not look like:

```txt
Generic e-commerce

Shopify template

Sex shop

Marketplace

Bootstrap dashboard
```

---

# Brand Palette

Create SCSS variables and CSS custom properties.

```scss
$black-abyss: #050505;
$blood-red: #6d0012;
$dark-crimson: #3b0008;
$chrome-silver: #c9c9c9;
$bone-white: #eaeaea;
$ash-gray: #1a1a1a;
$border-dark: #262626;
```

Expose as CSS variables:

```scss
:root {
  --color-black-abyss: #050505;
  --color-blood-red: #6d0012;
  --color-dark-crimson: #3b0008;
  --color-chrome-silver: #c9c9c9;
  --color-bone-white: #eaeaea;
  --color-ash-gray: #1a1a1a;
  --color-border-dark: #262626;
}
```

---

# Typography

Use a serif font for titles and a sans-serif font for interface/body.

Recommended:

```txt
Titles:
Cinzel
Cormorant Garamond
Bodoni Moda

Body:
Inter
Geist
Neue Haas Grotesk fallback
```

If external fonts are not configured yet, use CSS fallbacks.

```scss
$font-heading: "Cinzel", "Cormorant Garamond", serif;
$font-body: "Inter", "Geist", system-ui, sans-serif;
```

---

# SCSS Architecture

Update styles structure:

```txt
src/styles/
│
├── abstracts/
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── _breakpoints.scss
│   ├── _typography.scss
│   └── _animations.scss
│
├── base/
│   ├── _reset.scss
│   ├── _globals.scss
│   └── _typography.scss
│
├── themes/
│   └── _dark.scss
│
└── globals.scss
```

`globals.scss` should import all base files.

---

# Global Styling

Apply global dark foundation:

```scss
html,
body {
  min-height: 100%;
  background: var(--color-black-abyss);
  color: var(--color-bone-white);
  font-family: $font-body;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea,
select {
  font: inherit;
}
```

---

# Layout Foundation

Create visually styled:

```txt
Header

Footer

PageContainer

SectionContainer
```

## Header

Requirements:

* Fixed or sticky header
* Logo text
* Navigation links
* Mobile menu foundation
* Transparent/dark background
* Subtle border bottom

Navigation:

```txt
Manifesto
About
Collections
Archive
Journal
Bespoke
Shop
Contact
```

## Footer

Requirements:

* Brand name
* Small manifesto phrase
* Navigation links
* Social links
* Legal placeholder

---

# UI Primitives

Create styled reusable components:

```txt
Button

TextButton

Input

Textarea

Select

Badge

Card

MediaPlaceholder

SectionTitle

Eyebrow

Divider
```

Every component must have:

```txt
ComponentName.tsx

ComponentName.module.scss
```

---

# Button Variants

Required variants:

```txt
primary

secondary

ghost

danger
```

Example behavior:

```txt
primary
→ blood red background

secondary
→ transparent with chrome border

ghost
→ no background

danger
→ dark crimson
```

---

# Status Badges

Create status badge styles for:

```txt
available

bespoke

unique_piece

archived

sold_out
```

---

# Decorative Elements

Create simple SVG components:

```txt
Pentagram

InvertedCross

SpikesDivider

ChainDivider

OccultSeparator
```

Rules:

* Must be subtle
* Must not block readability
* Must be reusable
* Should accept className
* Should accept size where useful

No complex illustration yet.

---

# Page Styling

Apply first visual layer to:

```txt
Home

Manifesto

About / The Stylist

Collections

Collection Detail

Archive

Artifact Detail

Journal

Journal Article

Bespoke

Contact

Shop

Product Detail
```

This means:

* Layout spacing
* Section rhythm
* Typography hierarchy
* Dark background
* Cards
* Basic grids
* Basic forms
* Basic responsive rules

---

# Home Visual Sections

Home must include styled versions of:

```txt
Hero

Manifesto Preview

Stylist Preview

Collections Preview

Editorials Preview

Atelier Preview

Archive Preview

Journal Preview

Bespoke CTA

Contact CTA
```

---

# Responsive Design

Implement breakpoints:

```scss
$breakpoint-sm: 480px;
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;
$breakpoint-xl: 1280px;
```

Required:

* Mobile first
* Desktop enhancement
* Grids collapse correctly
* Header usable on mobile
* Forms usable on mobile

---

# Allowed Animations

Only simple CSS transitions:

```txt
hover

focus

active

opacity

border

background

transform scale under 1.03
```

Not allowed yet:

```txt
GSAP

Framer Motion

Scroll animations

Parallax

Complex cinematic motion
```

---

# Accessibility Foundation

Required:

* Visible focus states
* Buttons use button elements
* Inputs have labels
* Images/placeholders have accessible labels
* Correct heading hierarchy
* Sufficient contrast

---

# Out of Scope

Do not implement:

```txt
Backend integration

Authentication

Admin

Cart logic finalization

Payment integration

Real upload

Advanced animations

GSAP

Framer Motion

Production CMS

Real checkout
```

---

# Acceptance Criteria

This goal is complete when:

* Dark visual foundation is implemented
* SCSS architecture is organized
* Design tokens exist
* Global theme exists
* Reusable UI primitives exist
* All public pages have first styled layout
* All public pages remain backed by mock data
* Header and Footer are styled
* Forms have styled fields
* Responsive layout works
* Decorative occult components exist
* No backend is required
* No admin is implemented
* No Tailwind is installed

```
```
