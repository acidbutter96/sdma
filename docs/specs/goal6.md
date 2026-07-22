# Goal 6 — Frontend Admin Mocked Platform

## Objective

Implement the first administrative experience for the SDMA/Sodoma frontend using mocked data only.

This goal creates the admin structure, admin navigation, mocked management screens, local CRUD interactions, status updates, and content management flows.

No backend integration.

No real authentication.

No real persistence beyond optional localStorage.

No uploads to external storage.

The goal is to validate the admin UX before connecting it to FastAPI and PostgreSQL.

---

# Requirements

The project must already have:

* Goal 1 completed
* Goal 2 completed
* Goal 3 completed
* Goal 4 completed
* Goal 5 completed

---

# Scope

This goal covers:

```txt
Admin layout

Admin dashboard

Mock login screen

Artifacts management

Collections management

Journal management

Products management

Custom orders management

Contacts management

Mock CRUD

Mock status updates

Local admin state
```

---

# Out of Scope

Do not implement:

```txt
FastAPI integration

PostgreSQL

JWT real authentication

Refresh tokens

Role permissions from backend

Real file upload

Real image storage

Real email sending

Real payment management

RabbitMQ

Microservices

Production security
```

---

# Routes

Create admin routes:

```txt
/admin

/admin/login

/admin/artifacts
/admin/artifacts/new
/admin/artifacts/[id]/edit

/admin/collections
/admin/collections/new
/admin/collections/[id]/edit

/admin/journal
/admin/journal/new
/admin/journal/[id]/edit

/admin/products
/admin/products/new
/admin/products/[id]/edit

/admin/custom-orders
/admin/custom-orders/[id]

/admin/contacts
/admin/contacts/[id]
```

---

# Admin Route Structure

```txt
src/app/admin/
│
├── layout.tsx
├── page.tsx
├── login/
│   └── page.tsx
│
├── artifacts/
│   ├── page.tsx
│   ├── new/
│   │   └── page.tsx
│   └── [id]/
│       └── edit/
│           └── page.tsx
│
├── collections/
│   ├── page.tsx
│   ├── new/
│   │   └── page.tsx
│   └── [id]/
│       └── edit/
│           └── page.tsx
│
├── journal/
│   ├── page.tsx
│   ├── new/
│   │   └── page.tsx
│   └── [id]/
│       └── edit/
│           └── page.tsx
│
├── products/
│   ├── page.tsx
│   ├── new/
│   │   └── page.tsx
│   └── [id]/
│       └── edit/
│           └── page.tsx
│
├── custom-orders/
│   ├── page.tsx
│   └── [id]/
│       └── page.tsx
│
└── contacts/
    ├── page.tsx
    └── [id]/
        └── page.tsx
```

---

# Mock Authentication

Create a mocked admin session.

```txt
src/store/admin-session.store.ts
```

Required behavior:

```txt
Login with any email/password

Set mocked admin session

Persist session optionally in localStorage

Logout clears session

Protected admin pages redirect to /admin/login when no session exists
```

Mock admin user:

```ts
export type MockAdminUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor";
};
```

No real password validation.

No real security.

This is only a UX placeholder.

---

# Admin Layout

Create:

```txt
src/components/admin/AdminLayout/
│
├── AdminLayout.tsx
└── AdminLayout.module.scss
```

Structure:

```txt
Sidebar

Topbar

Content Area
```

Sidebar links:

```txt
Dashboard

Artifacts

Collections

Journal

Products

Custom Orders

Contacts

Back to Site

Logout
```

---

# Admin Dashboard

Route:

```txt
/admin
```

Dashboard cards:

```txt
Total Artifacts

Total Products

Open Custom Orders

Unread Contacts

Published Journal Posts

Sold Out Items
```

Recent lists:

```txt
Recent Custom Orders

Recent Contacts

Recently Updated Content
```

---

# Artifacts Management

Routes:

```txt
/admin/artifacts
/admin/artifacts/new
/admin/artifacts/[id]/edit
```

Features:

```txt
List artifacts

Search by name

Filter by status

Filter by collection

Create mocked artifact

Edit mocked artifact

Delete mocked artifact

Update status
```

Fields:

```txt
Name

Slug

Description

Materials

Collection

Year

Status

Images as URL strings
```

Status values:

```txt
available

bespoke

unique_piece

archived

sold_out
```

---

# Collections Management

Routes:

```txt
/admin/collections
/admin/collections/new
/admin/collections/[id]/edit
```

Features:

```txt
List collections

Create mocked collection

Edit mocked collection

Delete mocked collection

Set cover image URL
```

Fields:

```txt
Name

Slug

Description

Cover Image URL
```

---

# Journal Management

Routes:

```txt
/admin/journal
/admin/journal/new
/admin/journal/[id]/edit
```

Features:

```txt
List posts

Search posts

Filter by category

Create mocked post

Edit mocked post

Delete mocked post

Set publish status
```

Fields:

```txt
Title

Slug

Excerpt

Category

Cover Image URL

Published At

Content
```

Publish status:

```txt
draft

published

archived
```

---

# Products Management

Routes:

```txt
/admin/products
/admin/products/new
/admin/products/[id]/edit
```

Features:

```txt
List products

Search products

Create mocked product

Edit mocked product

Delete mocked product

Update availability
```

Fields:

```txt
Name

Slug

Description

Price in cents

Images as URL strings

Available
```

---

# Custom Orders Management

Routes:

```txt
/admin/custom-orders
/admin/custom-orders/[id]
```

Features:

```txt
List custom orders

Search by client name

Filter by status

View custom order detail

Update custom order status

Add internal note

View source artifact if present
```

Statuses:

```txt
new

in_review

budget_sent

approved

production

finished

cancelled
```

Detail fields:

```txt
Client name

Email

Phone

Instagram

City

Piece type

Budget range

Description

Reference links

Source artifact

Status history

Internal notes
```

---

# Contacts Management

Routes:

```txt
/admin/contacts
/admin/contacts/[id]
```

Features:

```txt
List contacts

Search by name/email

Filter by category

View contact detail

Update contact status

Add internal note
```

Contact categories:

```txt
collaboration

product_inquiry

editorial

event

other
```

Contact statuses:

```txt
new

read

in_progress

answered

archived
```

---

# Admin Components

Create:

```txt
src/components/admin/
│
├── AdminLayout/
├── AdminSidebar/
├── AdminTopbar/
├── AdminPageHeader/
├── AdminCard/
├── AdminTable/
├── AdminTableActions/
├── AdminSearchInput/
├── AdminFilterSelect/
├── AdminStatusBadge/
├── AdminEmptyState/
├── AdminFormLayout/
├── AdminTextField/
├── AdminTextarea/
├── AdminSelect/
├── AdminImageUrlList/
├── AdminConfirmDialog/
└── AdminDetailSection/
```

Each component must have:

```txt
ComponentName.tsx

ComponentName.module.scss
```

---

# Admin Store

Create local stores:

```txt
src/store/admin-artifacts.store.ts
src/store/admin-collections.store.ts
src/store/admin-journal.store.ts
src/store/admin-products.store.ts
src/store/admin-custom-orders.store.ts
src/store/admin-contacts.store.ts
```

Stores must initialize from mocked data.

They may persist in localStorage.

Required operations:

```txt
list

getById

create

update

delete

filter

search
```

For custom orders and contacts:

```txt
updateStatus

addInternalNote
```

---

# Form Rules

All forms must have:

```txt
Labels

Required field validation

Error messages

Cancel button

Save button

Success feedback
```

No real backend submission.

---

# Admin Styling

Use the visual foundation from Goal 3.

Admin should remain dark and brand-consistent, but more functional.

The admin should not be overly cinematic.

Admin priorities:

```txt
Legibility

Speed

Clarity

Data density

Easy editing
```

---

# Mock Data Updates

Add or update:

```txt
src/mocks/admin-users.mock.ts
src/mocks/custom-orders.mock.ts
src/mocks/contacts.mock.ts
```

Custom orders and contacts should include enough realistic examples for table/list/detail states.

---

# Header Behavior

Public header must not show admin links by default.

Admin access can be manual through:

```txt
/admin
```

or an optional hidden/dev footer link.

---

# UX Rules

## Lists

* Show empty state
* Show loading-like placeholder only if needed
* Search should work locally
* Filters should work locally
* Delete should require confirmation

## Details

* Details should clearly show current status
* Notes should be append-only in local state
* Status changes should be visible immediately

## Forms

* User must understand whether they are creating or editing
* Slug can be manually edited
* Image fields can be URL strings for now

---

# Accessibility

Required:

```txt
Tables must have readable headers

Forms must use labels

Buttons must be real buttons

Dialogs must be keyboard accessible where possible

Focus states must remain visible

Status must not rely only on color
```

---

# Acceptance Criteria

This goal is complete when:

* Admin routes exist
* Mock login works
* Admin layout exists
* Admin dashboard exists
* Artifacts can be listed, created, edited, deleted locally
* Collections can be listed, created, edited, deleted locally
* Journal posts can be listed, created, edited, deleted locally
* Products can be listed, created, edited, deleted locally
* Custom orders can be listed and inspected
* Custom order status can be updated locally
* Internal notes can be added to custom orders
* Contacts can be listed and inspected
* Contact status can be updated locally
* Internal notes can be added to contacts
* All admin data is mock/local only
* No backend is required
* No real authentication is implemented
* No real uploads are implemented
* No Tailwind is installed

```
```
