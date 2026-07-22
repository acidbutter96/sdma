# Goal 7 — Customer Accounts, Authentication & Admin Customer Management

## Objective

Implement the customer account layer for the SDMA/Sodoma frontend using mocked data and local state first.

This goal introduces public login, signup, customer profile, customer order/reservation history, customer data collection, CPF handling, account status, and admin customer management.

This is still frontend-only.

No real backend.

No real authentication.

No real email sending.

No real CPF verification.

No real payment integration.

The goal is to define and validate the full customer/account UX before connecting it to FastAPI, PostgreSQL, communication service, and payment service.

---

# Requirements

The project must already have:

* Goal 1 completed
* Goal 2 completed
* Goal 3 completed
* Goal 4 completed
* Goal 5 completed
* Goal 6 completed

---

# Business Reason

When a user makes an order, reservation, or bespoke request, SDMA needs enough customer data to manage the relationship properly.

Required customer data may include:

```txt
Name

Email

Phone

CPF

Instagram

Address optional

Consent information
```

This is important for:

```txt
Reservations

Orders

Custom orders

Payment identification

Customer communication

Fraud prevention

Admin management

Legal and operational records
```

---

# Scope

This goal covers:

```txt
Public signup

Public login

Mock customer session

Customer profile

Customer data completion

CPF field

Phone field

Customer order history

Customer reservation history

Customer bespoke request history

Admin customer list

Admin customer detail

Admin block/unblock

Admin email action mock

Admin customer notes

LGPD consent placeholders
```

---

# Out of Scope

Do not implement:

```txt
Real backend authentication

JWT from backend

Real password hashing

Real CPF validation with external services

Real email sending

Real SMS

Real WhatsApp

Real customer database

Real payment integration

Real admin permissions from backend

Production LGPD automation
```

---

# Public Routes

Add:

```txt
/login

/signup

/account

/account/profile

/account/orders

/account/reservations

/account/bespoke

/account/security
```

---

# Admin Routes

Add:

```txt
/admin/customers

/admin/customers/[id]
```

---

# Route Structure

```txt
src/app/
│
├── login/
│   └── page.tsx
│
├── signup/
│   └── page.tsx
│
├── account/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── profile/
│   │   └── page.tsx
│   ├── orders/
│   │   └── page.tsx
│   ├── reservations/
│   │   └── page.tsx
│   ├── bespoke/
│   │   └── page.tsx
│   └── security/
│       └── page.tsx
│
└── admin/
    └── customers/
        ├── page.tsx
        └── [id]/
            └── page.tsx
```

---

# Customer Types

Create:

```txt
src/types/customer.ts
```

```ts
export type CustomerStatus =
  | "active"
  | "blocked"
  | "pending_profile"
  | "deleted";

export type CustomerConsent = {
  marketingEmails: boolean;
  transactionalEmails: boolean;
  whatsappContact: boolean;
  acceptedTerms: boolean;
  acceptedPrivacyPolicy: boolean;
  acceptedAt?: string;
};

export type CustomerProfile = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  cpf?: string;
  instagram?: string;
  birthDate?: string;
  status: CustomerStatus;
  consent: CustomerConsent;
  createdAt: string;
  updatedAt: string;
};

export type CustomerAddress = {
  id: string;
  customerId: string;
  label: string;
  zipCode: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  isDefault: boolean;
};
```

---

# Auth Types

Create:

```txt
src/types/auth.ts
```

```ts
export type MockAuthUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin" | "editor";
};

export type LoginFormData = {
  email: string;
  password: string;
};

export type SignupFormData = {
  name: string;
  email: string;
  phone: string;
  cpf: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
  acceptedPrivacyPolicy: boolean;
  marketingEmails?: boolean;
  whatsappContact?: boolean;
};
```

---

# Customer Reservation Types

Create:

```txt
src/types/reservation.ts
```

```ts
export type ReservationStatus =
  | "created"
  | "waiting_payment"
  | "reserved"
  | "expired"
  | "cancelled"
  | "converted_to_order";

export type Reservation = {
  id: string;
  customerId: string;
  artifactId?: string;
  productId?: string;
  code: string;
  status: ReservationStatus;
  expiresAt: string;
  createdAt: string;
};
```

---

# Mock Data

Create:

```txt
src/mocks/customers.mock.ts
src/mocks/customer-addresses.mock.ts
src/mocks/reservations.mock.ts
```

Use fake and masked data only.

Example:

```ts
export const customersMock = [
  {
    id: "customer-001",
    name: "Mock Customer",
    email: "client@example.com",
    phone: "+55 00 00000-0000",
    cpf: "***.123.456-**",
    status: "active",
  },
];
```

Do not use real CPF, real phone, or real customer data.

---

# Customer Session Store

Create:

```txt
src/store/customer-session.store.ts
```

Required behavior:

```txt
Mock login

Mock signup

Mock logout

Persist mocked customer session in localStorage

Expose current customer

Expose isAuthenticated

Expose updateProfile

Expose completeProfile
```

No real password validation.

No real security.

---

# Customer Account Store

Create:

```txt
src/store/customer-account.store.ts
```

Required behavior:

```txt
Update profile locally

Update consent locally

Manage addresses locally

List customer orders from mock data

List customer reservations from mock data

List customer bespoke requests from mock data
```

---

# Login Page

Route:

```txt
/login
```

Features:

```txt
Email field

Password field

Remember me optional

Submit button

Signup link

Forgot password placeholder link

Mock error state

Mock success redirect to /account
```

---

# Signup Page

Route:

```txt
/signup
```

Required fields:

```txt
Name

Email

Phone

CPF

Password

Confirm password

Accept Terms

Accept Privacy Policy
```

Optional fields:

```txt
Marketing email consent

WhatsApp contact consent

Instagram
```

Validation:

```txt
Required fields

Email format

Phone format basic

CPF mask format

Password confirmation

Terms accepted

Privacy policy accepted
```

No real CPF validation yet.

---

# Account Layout

Create:

```txt
src/components/account/AccountLayout/
│
├── AccountLayout.tsx
└── AccountLayout.module.scss
```

Structure:

```txt
Account Sidebar

Account Header

Content Area
```

Navigation:

```txt
Overview

Profile

Orders

Reservations

Bespoke Requests

Security

Logout
```

---

# Account Overview

Route:

```txt
/account
```

Show:

```txt
Customer name

Profile completion status

Recent orders

Recent reservations

Recent bespoke requests

CTA to complete profile if CPF/phone is missing
```

---

# Account Profile

Route:

```txt
/account/profile
```

Features:

```txt
View profile

Edit profile

CPF field

Phone field

Instagram field

Consent settings

Address section placeholder
```

CPF should be masked when displayed.

---

# Account Orders

Route:

```txt
/account/orders
```

Show:

```txt
Order list

Order status

Order code

Order total

Created date
```

Mock data only.

---

# Account Reservations

Route:

```txt
/account/reservations
```

Show:

```txt
Reservation list

Reservation status

Expiration date

Reserved item

CTA to complete order if applicable
```

Mock data only.

---

# Account Bespoke Requests

Route:

```txt
/account/bespoke
```

Show:

```txt
Custom order requests

Status

Piece type

Budget range

Created date

CTA to view details placeholder
```

Mock data only.

---

# Account Security

Route:

```txt
/account/security
```

Show placeholders for:

```txt
Change password

Delete account request

Privacy data request
```

No real implementation yet.

---

# Checkout Integration Update

Update Goal 5 checkout behavior:

If user is not logged in:

```txt
Show options:

Login

Create account

Continue as guest optional
```

Recommended SDMA flow:

```txt
Reservations and orders should require account.

Bespoke requests may allow guest submission, but should encourage account creation.
```

For account-required flows, redirect:

```txt
/login?redirect=/checkout
```

or

```txt
/signup?redirect=/checkout
```

---

# Reservation Flow

Add reservation behavior for products/artifacts.

Routes do not need new pages yet.

From artifact/product detail:

```txt
Reserve item
```

If unauthenticated:

```txt
Redirect to /login?redirect=current-page
```

If authenticated but profile incomplete:

```txt
Redirect to /account/profile?required=cpf-phone
```

If authenticated and profile complete:

```txt
Create local reservation
Show reservation confirmation
```

---

# Admin Customer Store

Create:

```txt
src/store/admin-customers.store.ts
```

Required operations:

```txt
list

search

filterByStatus

getById

blockCustomer

unblockCustomer

addInternalNote

mockSendEmail

mockRequestProfileCompletion
```

---

# Admin Customers List

Route:

```txt
/admin/customers
```

Features:

```txt
List customers

Search by name/email

Filter by status

Filter incomplete profiles

Show account created date

Show customer status

Show CPF present/missing indicator

Show phone present/missing indicator
```

Columns:

```txt
Customer

Email

Phone

CPF

Status

Profile

Created At

Actions
```

---

# Admin Customer Detail

Route:

```txt
/admin/customers/[id]
```

Sections:

```txt
Customer identity

Contact information

CPF masked

Consent status

Account status

Orders

Reservations

Bespoke requests

Internal notes

Admin actions
```

Admin actions:

```txt
Block customer

Unblock customer

Mock send email

Mock request profile completion

Add internal note
```

---

# Admin Email Actions

This is mocked only.

Create UI actions:

```txt
Send email

Request missing CPF

Request missing phone

Send reservation reminder

Send order follow-up
```

When clicked:

```txt
Show success toast

Append action to local customer activity log
```

No real email should be sent.

---

# Customer Activity Log

Create type:

```txt
src/types/customer-activity.ts
```

```ts
export type CustomerActivityType =
  | "account_created"
  | "profile_updated"
  | "customer_blocked"
  | "customer_unblocked"
  | "email_mock_sent"
  | "profile_completion_requested"
  | "reservation_created"
  | "order_created";

export type CustomerActivity = {
  id: string;
  customerId: string;
  type: CustomerActivityType;
  description: string;
  createdAt: string;
  createdBy?: string;
};
```

---

# LGPD / Privacy Foundation

Add visible placeholders for:

```txt
Terms acceptance

Privacy policy acceptance

Marketing consent

WhatsApp consent

Delete account request

Data export request
```

Rules:

```txt
CPF must be masked in UI lists.

CPF may only be fully visible while editing the customer profile by the customer.

Admin detail should show CPF masked by default.

Use fake/masked CPF in mocks.

Do not expose sensitive data unnecessarily.
```

---

# Header Updates

Public header should show:

If unauthenticated:

```txt
Login

Sign up
```

If authenticated:

```txt
Account

Logout

Cart count
```

---

# Components To Create

```txt
src/components/auth/
│
├── LoginForm/
├── SignupForm/
└── AuthCard/
```

```txt
src/components/account/
│
├── AccountLayout/
├── AccountSidebar/
├── AccountOverviewCard/
├── ProfileCompletionBanner/
├── CustomerProfileForm/
├── CustomerConsentForm/
├── CustomerOrderList/
├── CustomerReservationList/
└── CustomerBespokeList/
```

```txt
src/components/admin/customers/
│
├── AdminCustomerTable/
├── AdminCustomerDetail/
├── CustomerStatusBadge/
├── CustomerProfileIndicators/
├── CustomerActivityLog/
├── CustomerAdminActions/
└── CustomerInternalNotes/
```

Each component must have:

```txt
ComponentName.tsx

ComponentName.module.scss
```

---

# UX Rules

## Signup

Signup must feel trustworthy.

Do not make it feel like a generic marketplace.

Use SDMA tone, but keep form clarity.

## Login

Login must be simple.

Do not overdesign.

## Account

Account area should be functional and dark, similar to admin but softer.

## Admin Customer Management

Admin customer management must prioritize:

```txt
Identity

Contactability

Risk

Orders

Reservations

Bespoke history
```

---

# Accessibility

Required:

```txt
Forms use labels

Errors are readable

CPF and phone masks are not the only source of validation

Buttons are real buttons

Status does not rely only on color

Blocked state must be clear text

Focus states remain visible
```

---

# Security Notes For Future Backend Goal

This frontend goal does not implement real security.

Future backend must implement:

```txt
Password hashing

JWT or secure session cookies

Refresh token rotation

CPF encryption or strong access control

Audit logs

Rate limiting

Email verification

Password reset

LGPD data deletion/export

Role-based admin permissions
```

---

# Acceptance Criteria

This goal is complete when:

* Login route exists
* Signup route exists
* Account routes exist
* Customer session works locally
* Mock signup creates local customer session
* Mock login creates local customer session
* Logout works locally
* Customer profile can be edited locally
* CPF field exists and is masked in display
* Phone field exists
* Consent fields exist
* Account overview shows profile completion
* Customer orders show mock history
* Customer reservations show mock history
* Customer bespoke requests show mock history
* Checkout requires login or offers account flow
* Reservation flow checks authentication and profile completeness
* Admin customers route exists
* Admin customer detail route exists
* Admin can block/unblock customer locally
* Admin can add internal notes locally
* Admin can trigger mocked email actions
* Admin customer list shows profile completeness indicators
* No real backend is required
* No real authentication is implemented
* No real emails are sent
* No real CPF data is used in mocks
* No Tailwind is installed

```
```
