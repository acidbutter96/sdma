# Goal 2 — Frontend Wireframe Structure

## Objective

Transform the placeholder pages into navigable wireframes that represent the final product architecture.

This goal focuses on layout composition, information hierarchy, content blocks, user journeys, and page structure.

No final visual design should be implemented yet.

No animations.

No dark theme implementation.

No branding implementation.

The objective is to validate UX and content organization before visual implementation.

---

# Design Philosophy

The project is not an e-commerce first platform.

The platform hierarchy should be:

```txt
70% Brand

20% Products

10% Commerce
```

The user should first discover:

* Brand
* Story
* Craftsmanship
* Collections
* Editorials

Only after that:

* Products
* Bespoke Orders
* Shop

---

# Site Map

```txt
Home

├── Manifesto
├── About / The Stylist
├── Collections
├── Editorials
├── Atelier
├── Archive
├── Journal
├── Bespoke
├── Contact
└── Shop
```

---

# Home Page Wireframe

```txt
┌─────────────────────────────┐
│ Header                      │
├─────────────────────────────┤
│ Hero                        │
├─────────────────────────────┤
│ Manifesto Preview           │
├─────────────────────────────┤
│ About / Stylist Preview     │
├─────────────────────────────┤
│ Collections Preview         │
├─────────────────────────────┤
│ Editorials Preview          │
├─────────────────────────────┤
│ Atelier Preview             │
├─────────────────────────────┤
│ Archive Preview             │
├─────────────────────────────┤
│ Journal Preview             │
├─────────────────────────────┤
│ Bespoke CTA                 │
├─────────────────────────────┤
│ Contact CTA                 │
├─────────────────────────────┤
│ Footer                      │
└─────────────────────────────┘
```

---

# About / The Stylist Page

Purpose:

Tell the story of the stylist, the creative process, the references, and the evolution of the brand.

This page is a key part of the brand narrative.

Structure:

```txt
Page Title

Stylist Introduction

Portrait / Media Placeholder

Creative Statement

Trajectory Timeline

Influences

Connection With The Brand

Related Journal Articles

Bespoke CTA
```

Wireframe:

```txt
┌─────────────────────────────┐
│ Page Title                  │
├─────────────────────────────┤
│ Stylist Intro + Portrait    │
├─────────────────────────────┤
│ Creative Statement          │
├─────────────────────────────┤
│ Timeline                    │
│  ├── Milestone              │
│  ├── Milestone              │
│  └── Milestone              │
├─────────────────────────────┤
│ Influences                  │
├─────────────────────────────┤
│ Brand Connection            │
├─────────────────────────────┤
│ Related Journal Articles    │
├─────────────────────────────┤
│ Bespoke CTA                 │
└─────────────────────────────┘
```

Required Components:

```txt
StylistIntro
StylistStatement
StylistTimeline
StylistInfluences
StylistRelatedPosts
```

Mock Data:

```txt
stylist.mock.ts
```

Types:

```txt
stylist.ts
```

---

# Hero Section

Structure:

```txt
Headline

Supporting Text

Primary CTA

Secondary CTA

Hero Media Placeholder
```

Required Components:

```txt
HeroSection

HeroContent

HeroMedia
```

---

# Manifesto Page

Structure:

```txt
Page Title

Introduction

Manifesto Blocks

Closing Statement
```

Wireframe:

```txt
┌──────────────┐
│ Title        │
├──────────────┤
│ Intro        │
├──────────────┤
│ Block 1      │
├──────────────┤
│ Block 2      │
├──────────────┤
│ Block 3      │
├──────────────┤
│ Closing      │
└──────────────┘
```

---

# Collections Page

Structure:

```txt
Collection Grid
```

Wireframe:

```txt
┌────────────┬────────────┐
│ Collection │ Collection │
├────────────┼────────────┤
│ Collection │ Collection │
└────────────┴────────────┘
```

---

# Collection Detail

Structure:

```txt
Collection Header

Collection Description

Featured Artifacts

Related Editorials
```

---

# Archive Page

Structure:

```txt
Filters

Artifact Grid
```

Wireframe:

```txt
Filters

┌─────┬─────┬─────┐
│ A1  │ A2  │ A3  │
├─────┼─────┼─────┤
│ A4  │ A5  │ A6  │
└─────┴─────┴─────┘
```

---

# Artifact Detail

Structure:

```txt
Gallery

Artifact Information

Materials

Collection

Status

Related Artifacts

Bespoke CTA
```

---

# Journal Page

Structure:

```txt
Featured Article

Article List

Categories
```

Wireframe:

```txt
Featured

────────────

Article

Article

Article

Article
```

---

# Journal Article

Structure:

```txt
Cover

Title

Metadata

Content

Related Articles
```

---

# Atelier Page

Purpose:

Explain craftsmanship and creation process.

Structure:

```txt
Introduction

Process Timeline

Materials

Workshop Gallery
```

---

# Bespoke Page

Purpose:

Convert visitors into custom orders.

Structure:

```txt
Introduction

Process Explanation

Benefits

Order Form
```

Wireframe:

```txt
Intro

Process

Benefits

Form
```

---

# Contact Page

Structure:

```txt
Contact Options

Form

Social Links
```

---

# Shop Page

Structure:

```txt
Filters

Products Grid
```

Wireframe:

```txt
Filters

┌─────┬─────┬─────┐
│ P1  │ P2  │ P3  │
├─────┼─────┼─────┤
│ P4  │ P5  │ P6  │
└─────┴─────┴─────┘
```

---

# Product Detail

Structure:

```txt
Gallery

Information

Price

Add To Cart

Related Products
```

---

# Components To Create

## Layout

```txt
Header
Footer
PageContainer
SectionContainer
```

## Home

```txt
HeroSection
ManifestoPreview
StylistPreview
CollectionsPreview
EditorialsPreview
AtelierPreview
ArchivePreview
JournalPreview
BespokeCTA
ContactCTA
```

## About / Stylist

```txt
StylistIntro
StylistStatement
StylistTimeline
StylistInfluences
StylistRelatedPosts
```

## Collections

```txt
CollectionGrid
CollectionCard
CollectionHeader
```

## Archive

```txt
ArtifactGrid
ArtifactCard
ArtifactFilters
```

## Journal

```txt
JournalList
JournalCard
FeaturedArticle
```

## Bespoke

```txt
BespokeProcess
BespokeBenefits
BespokeForm
```

## Shop

```txt
ProductGrid
ProductCard
ProductFilters
```

---

# Mock Data Usage

Every page must consume mocked data.

No hardcoded content directly inside pages.

Pages should use:

```txt
features/*
```

to retrieve mock content.

---

# Acceptance Criteria

The goal is complete when:

* All pages have real wireframe structure
* The About / The Stylist page exists
* The homepage includes an About / Stylist preview section
* Stylist mock data exists
* Stylist domain types exist
* All pages consume mocked data
* Layout hierarchy is defined
* User journeys are clear
* Navigation is complete
* Components are reusable
* No final design exists yet
* No animations exist yet
* No branding exists yet
* Frontend is ready for visual implementation

```
```
