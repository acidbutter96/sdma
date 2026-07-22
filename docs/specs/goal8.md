# Goal 8 — Editorial CMS & Media Management

## Objective

Transform SDMA into a fully manageable editorial platform.

This goal focuses on content creation, media management, collections, campaigns, stylist storytelling, community content, and homepage composition.

The objective is to allow the stylist/admin to operate the entire brand without touching code.

This is still frontend-first.

Backend integration will happen in future goals.

---

# Requirements

The project must already have:

* Goal 1 completed
* Goal 2 completed
* Goal 3 completed
* Goal 4 completed
* Goal 5 completed
* Goal 6 completed
* Goal 7 completed

---

# Business Context

SDMA is not primarily an e-commerce.

The platform hierarchy remains:

```txt
70% Brand

20% Products

10% Commerce
```

The content layer is responsible for:

```txt
Brand perception

Authority

Storytelling

Campaigns

Editorials

Community

Luxury positioning
```

---

# Scope

This goal covers:

```txt
Media Library

Homepage Builder

Editorial CMS

Journal CMS

Collection CMS

Stylist Story CMS

Community CMS

Featured Content Management

SEO Management

Content Relationships
```

---

# Out Of Scope

Do not implement:

```txt
Backend persistence

S3 integration

Real uploads

AI generation

Payments

RabbitMQ

Microservices

Email automation
```

---

# Admin Sections

Add:

```txt
/admin/media

/admin/homepage

/admin/editorials

/admin/community

/admin/seo
```

---

# Media Library

Route:

```txt
/admin/media
```

Purpose:

Centralize all visual assets.

Features:

```txt
Search media

Filter media

Preview media

Copy URL

Tag media

Organize by collection

Organize by campaign

Organize by editorial
```

Mock fields:

```txt
id

title

url

alt

tags

created_at
```

---

# Homepage Builder

Route:

```txt
/admin/homepage
```

Purpose:

Control homepage composition without code changes.

Sections:

```txt
Hero

Manifesto Preview

Stylist Preview

Collections

Editorials

Atelier

Archive

Journal

Community

Bespoke CTA

Contact CTA
```

Features:

```txt
Enable section

Disable section

Reorder sections

Select featured content

Edit headlines

Edit supporting text
```

---

# Editorial CMS

Route:

```txt
/admin/editorials
```

Purpose:

Manage visual campaigns.

Fields:

```txt
Title

Slug

Year

Cover Image

Description

Credits

Gallery

Status
```

Status:

```txt
Draft

Published

Archived
```

---

# Editorial Detail

Route:

```txt
/admin/editorials/[id]/edit
```

Features:

```txt
Manage gallery

Manage credits

Manage cover

Manage ordering

Preview editorial
```

---

# Journal CMS Upgrade

Extend current Journal.

New capabilities:

```txt
Featured article

Related articles

Cover image

Gallery blocks

Quote blocks

Rich content sections
```

---

# Collections CMS Upgrade

Extend collection management.

Add:

```txt
Collection Manifesto

Collection Story

Collection Cover

Collection Campaign

Related Editorials

Related Artifacts
```

---

# Stylist Story CMS

New route:

```txt
/admin/stylist
```

Purpose:

Manage the "About The Stylist" section.

Fields:

```txt
Biography

Creative Statement

Timeline

Milestones

Influences

Featured Images

Related Articles
```

---

# Community CMS

Route:

```txt
/admin/community
```

Purpose:

Manage the cult/community section described in the SDMA concept.

Features:

```txt
Community Entries

Events

Performances

Featured Members

Seen In

Gallery
```

---

# Seen In Management

Based on luxury fashion references.

Fields:

```txt
Name

Role

Image

Instagram

Description

Featured
```

Examples:

```txt
Artists

Performers

Models

Drag Artists

Underground Culture
```

---

# Homepage Featured Content

Admin can choose:

```txt
Featured Collection

Featured Editorial

Featured Journal Post

Featured Artifact

Featured Community Entry
```

---

# SEO Management

Route:

```txt
/admin/seo
```

Manage:

```txt
Meta Title

Meta Description

Open Graph

Twitter Cards

Canonical URL

Indexing
```

For:

```txt
Homepage

Collections

Editorials

Journal

Artifacts

Products
```

---

# Content Relationships

Create visual linking.

Examples:

```txt
Collection
↓
Editorial

Editorial
↓
Artifacts

Artifact
↓
Bespoke

Journal
↓
Collection

Community Entry
↓
Editorial
```

This is critical for the luxury/editorial navigation model.

---

# New Components

```txt
MediaLibrary

MediaPicker

HomepageBuilder

SectionToggle

SectionOrderList

EditorialForm

CommunityForm

SeenInForm

SeoForm

ContentRelationSelector
```

---

# Mock Data

Add:

```txt
editorials.mock.ts

community.mock.ts

media.mock.ts

seen-in.mock.ts

homepage.mock.ts
```

---

# UX Requirements

Admin users should feel like they are managing:

```txt
A Fashion Brand

A Creative Studio

An Editorial Platform
```

Not:

```txt
A Generic Store
```

---

# Acceptance Criteria

This goal is complete when:

* Media Library exists
* Homepage Builder exists
* Editorial CMS exists
* Community CMS exists
* Seen In management exists
* Stylist CMS exists
* SEO management exists
* Featured content management exists
* Content relationships exist
* All sections operate using mocked data
* No backend is required
* No real uploads are required
* No external services are required

```
```
