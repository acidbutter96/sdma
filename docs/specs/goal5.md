# Goal 5 — Frontend Commerce & Local State

## Objective

Implement the first commerce layer of the SDMA/Sodoma frontend using local state only.

This goal must create the user experience for cart, product selection, mocked checkout, bespoke requests, favorites, and commerce-related flows without backend integration.

No real payment.

No real authentication.

No real API.

No real order persistence.

The goal is to prepare the frontend commerce experience so it can later be connected to FastAPI, PostgreSQL, and the payments service.

---

# Requirements

The project must already have:

* Goal 1 completed
* Goal 2 completed
* Goal 3 completed
* Goal 4 completed

---

# Scope

This goal covers:

```txt
Shop

Product detail

Cart

Mock checkout

Favorites

Bespoke request flow

Artifact request flow

Local state management

Mock order confirmation
```

---

# Out of Scope

Do not implement:

```txt
Backend integration

FastAPI calls

PostgreSQL

Authentication

Admin

Real checkout

Payment gateway

Payment webhooks

Real upload

Email sending

SMS

WhatsApp

RabbitMQ

Microservices integration
```

---

# State Management

Use local frontend state only.

Allowed options:

```txt
React Context

Zustand

useReducer

localStorage
```

Recommended:

```txt
Zustand + localStorage persistence
```

State must be easy to replace later with backend integration.

---

# Store Modules

Create commerce store modules:

```txt
src/store/
│
├── cart.store.ts
├── favorites.store.ts
├── checkout.store.ts
└── bespoke.store.ts
```

If Zustand is used:

```txt
src/store/cart.store.ts
```

should expose:

```ts
addItem()
removeItem()
updateQuantity()
clearCart()
getTotalItems()
getSubtotal()
```

---

# Cart Model

Create types:

```txt
src/types/cart.ts
```

```ts
export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  priceInCents: number;
  quantity: number;
  image?: string;
};

export type CartState = {
  items: CartItem[];
  subtotalInCents: number;
  totalItems: number;
};
```

---

# Checkout Model

Create:

```txt
src/types/checkout.ts
```

```ts
export type CheckoutCustomer = {
  name: string;
  email: string;
  phone?: string;
  instagram?: string;
};

export type CheckoutAddress = {
  zipCode: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
};

export type CheckoutDraft = {
  customer: CheckoutCustomer;
  address?: CheckoutAddress;
  notes?: string;
};
```

---

# Mock Order Model

Create:

```txt
src/types/order.ts
```

```ts
export type MockOrderStatus =
  | "created"
  | "pending_payment"
  | "confirmed"
  | "cancelled";

export type MockOrder = {
  id: string;
  code: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  subtotalInCents: number;
  status: MockOrderStatus;
  createdAt: string;
};
```

---

# Bespoke Request Model

Create or update:

```txt
src/types/bespoke.ts
```

```ts
export type BespokePieceType =
  | "harness"
  | "collar"
  | "corset"
  | "headpiece"
  | "accessory"
  | "other";

export type BespokeBudgetRange =
  | "under_500"
  | "500_1000"
  | "1000_2000"
  | "above_2000"
  | "not_sure";

export type BespokeRequestDraft = {
  name: string;
  email: string;
  phone?: string;
  instagram?: string;
  city?: string;
  pieceType: BespokePieceType;
  budgetRange: BespokeBudgetRange;
  description: string;
  referenceLinks?: string[];
  sourceArtifactSlug?: string;
};
```

---

# Favorites

Create favorite behavior for:

```txt
Artifacts

Products

Journal posts optional
```

Favorites should persist locally.

Create:

```txt
src/types/favorite.ts
```

```ts
export type FavoriteEntityType =
  | "artifact"
  | "product"
  | "journal_post";

export type FavoriteItem = {
  id: string;
  slug: string;
  type: FavoriteEntityType;
  title: string;
  image?: string;
  createdAt: string;
};
```

---

# Pages To Update

## Shop Page

Implement:

```txt
Product list

Product filters

Product sorting

Add to cart

Favorite product

Empty state
```

Filters:

```txt
Available only

Price range

Collection

Product type
```

Sorting:

```txt
Newest

Price low to high

Price high to low
```

---

## Product Detail Page

Implement:

```txt
Product gallery

Price

Availability

Quantity selector

Add to cart

Favorite button

Related products

Mock shipping note

Mock checkout CTA
```

---

## Cart Page

Add new route:

```txt
/cart
```

Create:

```txt
src/app/cart/page.tsx
```

Features:

```txt
Cart item list

Quantity update

Remove item

Subtotal

Continue shopping

Go to checkout

Empty cart state
```

---

## Checkout Page

Add new route:

```txt
/checkout
```

Create:

```txt
src/app/checkout/page.tsx
```

Features:

```txt
Customer data form

Address form

Order summary

Mock place order button

Mock confirmation state
```

No payment integration.

The button should only create a local mock order confirmation.

---

## Checkout Success Page

Add new route:

```txt
/checkout/success
```

Create:

```txt
src/app/checkout/success/page.tsx
```

Features:

```txt
Mock order code

Confirmation message

Next steps

Back to archive

Back to shop
```

---

## Archive Page

Update:

```txt
Favorite artifact

Request similar piece CTA

Artifact filters
```

---

## Artifact Detail Page

Update:

```txt
Favorite artifact

Request similar piece button

Related artifacts

Bespoke CTA with source artifact
```

When user clicks:

```txt
Request Similar Piece
```

they should be directed to:

```txt
/bespoke?artifact=<artifact-slug>
```

---

## Bespoke Page

Update form to support:

```txt
sourceArtifactSlug

reference links

budget range

piece type

mock submission

success state
```

Submission must not send data to backend.

---

# Components To Create

## Commerce

```txt
src/components/commerce/
│
├── CartDrawer/
│   ├── CartDrawer.tsx
│   └── CartDrawer.module.scss
│
├── CartItem/
│   ├── CartItem.tsx
│   └── CartItem.module.scss
│
├── CartSummary/
│   ├── CartSummary.tsx
│   └── CartSummary.module.scss
│
├── QuantitySelector/
│   ├── QuantitySelector.tsx
│   └── QuantitySelector.module.scss
│
├── Price/
│   ├── Price.tsx
│   └── Price.module.scss
│
└── CheckoutSummary/
    ├── CheckoutSummary.tsx
    └── CheckoutSummary.module.scss
```

## Favorites

```txt
src/components/favorites/
│
└── FavoriteButton/
    ├── FavoriteButton.tsx
    └── FavoriteButton.module.scss
```

## Forms

```txt
src/components/forms/
│
├── CheckoutForm/
│   ├── CheckoutForm.tsx
│   └── CheckoutForm.module.scss
│
└── BespokeForm/
    ├── BespokeForm.tsx
    └── BespokeForm.module.scss
```

---

# Features Structure

Create or update:

```txt
src/features/shop/
│
├── components/
├── hooks/
├── utils/
└── services/
```

```txt
src/features/cart/
│
├── components/
├── hooks/
├── utils/
└── services/
```

```txt
src/features/checkout/
│
├── components/
├── hooks/
├── utils/
└── services/
```

```txt
src/features/bespoke/
│
├── components/
├── hooks/
├── utils/
└── services/
```

Services are mock-only for now.

Example:

```txt
mockCheckoutService.ts
```

---

# Utility Functions

Create:

```txt
src/lib/money.ts
```

```ts
export function formatPrice(valueInCents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valueInCents / 100);
}
```

Create:

```txt
src/lib/id.ts
```

```ts
export function createMockOrderCode(): string {
  return `SDMA-${Date.now()}`;
}
```

---

# Local Persistence

Persist:

```txt
Cart

Favorites

Checkout draft optional
```

Do not persist:

```txt
Sensitive payment data

Fake card data

Real documents
```

---

# Header Updates

Header should show:

```txt
Cart link with item count

Optional favorites link/icon
```

No login link yet.

No admin link yet.

---

# UX Rules

## Cart

* User must receive feedback after adding item
* Cart quantity cannot be lower than 1
* Removing an item should be clear
* Empty cart should have a strong CTA back to shop/archive

## Checkout

* Checkout must validate required fields locally
* Checkout must show order summary
* Checkout must create mock confirmation
* Checkout must clear cart only after mock order confirmation

## Bespoke

* Bespoke request must show success state
* If source artifact exists, form must display it as reference
* User must be able to remove/change source artifact

---

# Accessibility

Required:

```txt
Buttons use button elements

Forms use labels

Errors are readable

Focus states exist

Cart updates are understandable

No interaction depends only on hover
```

---

# Testing Suggestions

Optional but recommended:

```txt
Cart store unit tests

formatPrice tests

Mock checkout service tests

Bespoke form validation tests
```

---

# Acceptance Criteria

This goal is complete when:

* Cart route exists
* Checkout route exists
* Checkout success route exists
* Product can be added to cart
* Product quantity can be updated
* Product can be removed from cart
* Cart persists locally
* Favorites persist locally
* Shop page supports local filters
* Shop page supports local sorting
* Product detail page supports cart and favorites
* Archive supports favorite and request similar piece flow
* Bespoke page supports source artifact from query params
* Checkout creates local mock order
* Cart is cleared after mock confirmation
* Header shows cart item count
* No backend is required
* No real payment exists
* No authentication exists
* No admin is implemented
* No Tailwind is installed

```
```
