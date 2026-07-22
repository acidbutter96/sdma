# Goal 4 — Cinematic Frontend Experience

## Objective

Transform the styled SDMA/Sodoma frontend into a premium cinematic experience.

This goal introduces motion, scroll storytelling, editorial transitions, richer media behavior, and atmospheric interactions.

The goal is to make the frontend feel like a dark luxury fashion/editorial website, not a generic e-commerce platform.

---

# Requirements

The project must already have:

* Goal 1 completed
* Goal 2 completed
* Goal 3 completed

This goal builds on the existing styled pages and components.

---

# Tech Stack Additions

Add:

```txt
Framer Motion
GSAP
```

Optional:

```txt
Lenis
```

Use Lenis only if smooth scrolling is necessary and does not harm accessibility or performance.

---

# Experience Direction

The interface must feel like:

```txt
Dark editorial

Luxury fashion campaign

Underground ritual

Industrial leather archive

Cinematic brand story
```

Avoid:

```txt
Excessive glitch

Game-like effects

Heavy animations

Slow loading

Unreadable interactions
```

---

# Motion Principles

Animations must be:

* Slow
* Intentional
* Elegant
* Atmospheric
* Subtle
* Performance-safe

Do not animate everything.

Motion should guide attention, not distract.

---

# Global Motion Patterns

Implement reusable motion patterns:

```txt
FadeIn

RevealUp

RevealText

MediaZoom

SectionReveal

StaggerChildren

HoverLift

PageTransition
```

Each pattern should be reusable and documented.

---

# Animation Structure

Create:

```txt
src/lib/motion/
│
├── variants.ts
├── transitions.ts
└── scroll.ts
```

Optional components:

```txt
src/components/motion/
│
├── FadeIn/
│
├── RevealUp/
│
├── Stagger/
│
└── PageTransition/
```

---

# Home Cinematic Experience

Enhance the home page with:

```txt
Hero video / image atmosphere

Slow media zoom

Manifesto text reveal

Collections reveal on scroll

Editorial preview with large image movement

Archive horizontal or staggered reveal

Journal cinematic cards

Bespoke CTA dramatic reveal
```

Do not break the existing structure from Goal 2 and Goal 3.

---

# Hero

The hero must feel like an entry ritual.

Required:

* Full viewport height
* Large headline
* Supporting text
* Primary CTA
* Secondary CTA
* Background media placeholder or video
* Subtle overlay
* Slow zoom effect
* Optional ambient grain layer

No autoplay audio.

---

# Scroll Storytelling

Apply scroll reveals to:

```txt
Manifesto Preview

Stylist Preview

Collections Preview

Editorials Preview

Atelier Preview

Archive Preview

Journal Preview

Bespoke CTA
```

Each section should reveal with rhythm.

Avoid all sections using exactly the same animation.

---

# Page Transitions

Implement lightweight route transitions.

Rules:

* Must not block navigation
* Must not cause layout shift
* Must not feel slow
* Must be disabled/reduced when user prefers reduced motion

---

# Media Behavior

Images and media placeholders should support:

```txt
slow hover zoom

dark overlay

caption reveal

gallery transition

thumbnail selection
```

Use simple local placeholder images if final media is not available.

---

# Archive Cinematic Layer

Archive page should feel like a fashion artifact gallery.

Enhance:

* Artifact cards
* Status badges
* Filter reveal
* Hover media zoom
* Related artifacts section
* Bespoke CTA

---

# Artifact Detail Cinematic Layer

Enhance:

```txt
Gallery

Material list

Status area

Collection link

Related artifacts

Bespoke CTA
```

Gallery should support:

* Main image
* Thumbnail selection
* Hover zoom
* Smooth transition between images

Still mocked.

No real upload.

---

# Journal Cinematic Layer

Journal must feel like an editorial magazine.

Enhance:

* Featured article
* Large cover image
* Article cards
* Reading layout
* Related posts

Article detail page should be comfortable to read.

Do not sacrifice readability for aesthetics.

---

# About / Stylist Cinematic Layer

Enhance:

```txt
Stylist introduction

Portrait area

Creative statement

Trajectory timeline

Influences

Related journal posts
```

Timeline should have a strong editorial rhythm.

---

# Bespoke Cinematic Layer

Bespoke page must convert visitors into custom orders.

Enhance:

```txt
Process explanation

Benefits

Form

Success state

Bespoke CTA
```

Form interactions should be clear and accessible.

Submission remains mocked.

---

# Contact Cinematic Layer

Enhance:

```txt
Contact option cards

Contact form

Social links

Success state
```

Submission remains mocked.

---

# Decorative Motion

Decorative components from Goal 3 may receive subtle motion:

```txt
Pentagram

InvertedCross

SpikesDivider

ChainDivider

OccultSeparator
```

Allowed:

* opacity shift
* slow rotation under 5 degrees
* subtle parallax
* hover emphasis

Not allowed:

* aggressive spinning
* flashing
* distracting loops

---

# Accessibility

Respect reduced motion:

```scss
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
    transition: none;
    scroll-behavior: auto;
  }
}
```

In JavaScript motion logic, detect reduced motion and disable non-essential animations.

---

# Performance

Required:

* Avoid animating layout-heavy properties
* Prefer transform and opacity
* Lazy load heavy media
* Optimize images
* Avoid unnecessary client components
* Keep server components where possible
* Use client components only for interactive/motion sections

---

# Out of Scope

Do not implement:

```txt
Backend integration

Authentication

Admin

Real checkout

Payment gateway

Real upload

CMS

Real notifications

Microservices integration
```

---

# Acceptance Criteria

This goal is complete when:

* Framer Motion is installed and used where appropriate
* GSAP is installed and used only where it adds value
* Motion utilities exist
* Home has cinematic scroll storytelling
* Hero has atmospheric motion
* Archive and Journal feel editorial
* Artifact and Product detail pages have interactive media behavior
* Bespoke and Contact have polished mocked form interactions
* Decorative occult elements have subtle motion
* Reduced motion is respected
* Performance remains acceptable
* No backend is required
* No admin is implemented
* No Tailwind is installed

```
```
