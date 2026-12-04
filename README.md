# Tasty Treat

## Restaurant Ordering & Management Platform

Tasty Treat is a full-stack restaurant ordering and management platform consisting of two independent web applications backed by a shared Supabase infrastructure.

The platform provides customers with an online restaurant experience for discovering menu items, placing orders, making reservations and managing their accounts. It also provides restaurant administrators with a dedicated workspace for managing restaurant operations, menu configuration and business settings.

The system is built using a modern TypeScript-based technology stack, with a pnpm monorepo architecture and a shared PostgreSQL database.

**Customer Website:** https://tasty-treat-website.vercel.app
**GitHub Repository:** https://github.com/ashwin8223/tasty-treat

---

## Contents

1. [Platform Overview](#platform-overview)
2. [Applications](#applications)
3. [Customer Website](#customer-website)
4. [Administration Portal](#administration-portal)
5. [Technology Stack](#technology-stack)
6. [System Architecture](#system-architecture)
7. [Authentication and Authorization](#authentication-and-authorization)
8. [Database Architecture](#database-architecture)
9. [Order Processing](#order-processing)
10. [Reservation Management](#reservation-management)
11. [Security](#security)
12. [Repository Structure](#repository-structure)
13. [Local Development](#local-development)
14. [Environment Configuration](#environment-configuration)
15. [Build and Verification](#build-and-verification)
16. [Deployment](#deployment)
17. [Development Roadmap](#development-roadmap)
18. [Ownership and License](#ownership-and-license)

---

## Platform Overview

Tasty Treat is organized into two applications that serve different user groups while sharing the same backend infrastructure.

| Application           | Purpose                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Customer Website      | Restaurant discovery, menu browsing, ordering, reservations and account management        |
| Administration Portal | Restaurant configuration, menu administration, table management and operational workflows |
| Shared Backend        | Authentication, database persistence, application data and access control                 |

### Platform capabilities

- Customer-facing restaurant website.
- Dedicated administration application.
- Shared Supabase authentication and PostgreSQL database.
- Database-driven menu and restaurant configuration.
- Customer registration and account management.
- Online order placement and order history.
- Reservation submission.
- Role-based administrative access.
- Responsive interfaces with light and dark themes.

## Applications

### 1. Customer Website

The customer application provides the online restaurant experience.

**Implemented functionality**

| Feature                 | Description                                         |
| ----------------------- | --------------------------------------------------- |
| Home                    | Restaurant landing page                             |
| About                   | Restaurant information                              |
| Menu                    | Database-backed menu browsing                       |
| Cuisine filtering       | Browse menu items by cuisine                        |
| Category filtering      | Browse menu items by category                       |
| Search                  | Search menu items                                   |
| Pagination              | Paginated menu browsing                             |
| Shopping cart           | Add, remove and update cart items                   |
| Customer authentication | Email/password and Google sign-in                   |
| Password recovery       | Password reset workflow                             |
| Checkout                | Customer and delivery information validation        |
| Order creation          | Cash on Delivery order placement                    |
| Order confirmation      | Order success experience                            |
| Order history           | View previous customer orders                       |
| Account management      | Customer profile management                         |
| Address management      | Manage saved customer addresses                     |
| Password management     | Update account password                             |
| Account deletion        | Account removal with historical record preservation |
| Reservations            | Submit and confirm reservation requests             |
| Contact                 | Submit contact messages                             |
| Chatbot                 | Rule-based menu assistance                          |
| Metadata                | Page-specific metadata and favicon                  |

**Payment support:** Cash on Delivery (COD).

Online payment gateway integration is not currently implemented.

### 2. Administration Portal

The administration application provides a separate workspace for restaurant operations.

It uses its own authentication flow and verifies administrative authorization independently of customer authentication.

**Implemented foundation**

| Module            | Functionality                                            | Status                 |
| ----------------- | -------------------------------------------------------- | ---------------------- |
| Authentication    | Admin email/password login                               | Implemented            |
| Authorization     | Admin role verification and protected routes             | Implemented            |
| Password recovery | Forgot-password and reset-password workflows             | Implemented            |
| Dashboard         | Dashboard interface and existing overview components     | Initial implementation |
| Categories        | Create, view, update and delete categories               | Supabase integrated    |
| Cuisines          | Create, view, update and delete cuisines                 | Supabase integrated    |
| Menu              | Manage menu items, availability and category assignments | Supabase integrated    |
| Settings          | Manage restaurant operating and pricing settings         | Supabase integrated    |
| Tables            | Manage restaurant tables and availability                | Supabase integrated    |
| Orders            | Order administration                                     | Pending integration    |
| Reservations      | Reservation administration                               | Pending integration    |
| Customers         | Customer administration                                  | Pending integration    |

The five foundational management modules are connected to Supabase and have been manually tested.

The Orders and Reservations modules, dashboard analytics and related operational workflows are the next development milestones.

### Administration interface

The Admin application includes:

- Responsive dashboard layout.
- Collapsible navigation sidebar.
- Global navigation search.
- Keyboard shortcut for search (`Ctrl + K` / `⌘ + K`).
- Light and dark themes.
- Theme preference persistence.
- Authenticated administrator profile.
- Logout functionality.
- Notification panel foundation.
- Reusable UI components.
- Toast notifications.
- Form validation and confirmation dialogs.

Notifications will be connected to actual order and reservation events as those workflows are implemented.

---

## Customer Website

The customer application follows a feature-oriented architecture built with the Next.js App Router.

### Customer experience

The application supports the customer journey from menu discovery to order placement and account management.

### Checkout and payment

Checkout validates submitted customer information and cart contents before creating an order.

The current payment implementation supports Cash on Delivery.

- Payment method: `cod`
- Initial payment status: `pending`
- Online payment processing: Not implemented

### Customer identity

Customer authentication is handled through Supabase Auth.

The application maintains a separate customer record in PostgreSQL, linked to the authenticated Supabase identity.

This allows customer-facing business records to use the application's customer identifier rather than exposing authentication implementation details throughout the application.

---

## Administration Portal

The Admin application is maintained as a separate Next.js application within the monorepo.

### Authentication

- Email/password authentication.
- Supabase Auth session management.
- Protected application routes.
- Admin role verification through `userRoles`.
- Password recovery and reset.
- Logout and query-cache clearing.

### Role-based access

Administrative permissions are verified against the `userRoles` table.

An authenticated user must have the `admin` role to access protected administration functionality.

Database access is additionally restricted through Supabase Row Level Security policies.

### Management modules

**Categories**

- Category listing.
- Category creation and editing.
- Cuisine association.
- Linked menu-item counts.
- Protection against deleting categories referenced by menu items.

**Cuisines**

- Cuisine listing.
- Cuisine creation and editing.
- Linked category counts.
- Protection against deleting cuisines referenced by categories.

**Menu**

- Menu-item listing.
- Menu-item creation and editing.
- Category assignment.
- Cuisine information derived through category relationships.
- Availability management.
- Featured-item configuration.
- Menu-item deletion with foreign-key protection.

**Settings**

- Restaurant opening time.
- Restaurant closing time.
- Delivery fee.
- Minimum order amount.
- Tax rate.
- Reservation duration.

**Tables**

- Table listing.
- Table creation and editing.
- Table number.
- Seating capacity.
- Table location.
- Availability management.
- Protection against deleting tables referenced by reservations.

### Admin application architecture

The application separates:

- Authentication and authorization.
- Feature-specific API operations.
- TanStack Query hooks.
- Page-level components.
- Shared UI components.
- Theme and application providers.

React Hook Form is used for form management, TanStack Query for server-state operations and React Hot Toast for user feedback.

---

## Technology Stack

### Core application technologies

| Technology   | Responsibility                            |
| ------------ | ----------------------------------------- |
| Next.js      | Application framework and App Router      |
| React        | Component-based user interfaces           |
| TypeScript   | Static typing                             |
| Tailwind CSS | Styling and responsive layouts            |
| pnpm         | Package management and monorepo workspace |
| Git          | Version control                           |
| GitHub       | Source-code hosting                       |

### Backend and database

| Technology         | Responsibility                                 |
| ------------------ | ---------------------------------------------- |
| Supabase           | Backend platform                               |
| PostgreSQL         | Relational database                            |
| Supabase Auth      | Authentication and session management          |
| Supabase SSR       | Server-side authentication and cookie handling |
| Row Level Security | Database access control                        |

### Customer application

| Technology             | Responsibility                     |
| ---------------------- | ---------------------------------- |
| Google OAuth           | Customer authentication            |
| React Hot Toast        | Notifications                      |
| Next.js Server Actions | Server-side application operations |

### Administration application

| Technology      | Responsibility                        |
| --------------- | ------------------------------------- |
| TanStack Query  | Server-state management               |
| React Hook Form | Form state and validation             |
| React Hot Toast | Mutation feedback and notifications   |
| Lucide React    | Interface icons                       |
| Supabase SSR    | Authentication and session management |

### Infrastructure

| Platform | Responsibility                 |
| -------- | ------------------------------ |
| Vercel   | Customer application hosting   |
| Supabase | Managed backend infrastructure |
| GitHub   | Source control                 |

---

## System Architecture

Tasty Treat uses two independent frontend applications connected to shared backend services.

```mermaid
flowchart TB
    CUSTOMER["Customers"]
    ADMIN["Restaurant Administrators"]

    subgraph APPLICATIONS["Tasty Treat Applications"]
        CUSTOMER_APP["Customer Website"]
        ADMIN_APP["Administration Portal"]
    end

    subgraph BACKEND["Shared Supabase Backend"]
        AUTH["Supabase Auth"]
        DATABASE[("PostgreSQL Database")]
        STORAGE["Supabase Storage"]
    end

    CUSTOMER --> CUSTOMER_APP
    ADMIN --> ADMIN_APP

    CUSTOMER_APP <--> AUTH
    CUSTOMER_APP <--> DATABASE
    CUSTOMER_APP <--> STORAGE

    ADMIN_APP <--> AUTH
    ADMIN_APP <--> DATABASE
    ADMIN_APP <--> STORAGE
```

### Architectural principles

- Separate customer and administrator interfaces.
- Shared backend and database.
- Centralized authentication infrastructure.
- Independent authorization for administrative functionality.
- Feature-oriented application organization.
- Database-backed business operations.
- Server-side validation for sensitive operations.
- Reusable UI and application components.

---

## Authentication and Authorization

Supabase Auth manages authentication and sessions across the platform.

### Customer authentication

The Customer application supports:

- Email/password authentication.
- Google OAuth.
- Password recovery and reset.
- Cookie-based session management.
- Customer identity linkage.

### Administrative authentication

The Admin application uses email/password authentication.

Administrative authorization is verified separately using the `userRoles` table.

The Admin application protects its routes through its authentication proxy and server-side authorization checks.

### Identity relationship

```mermaid
flowchart TD
    AUTH_USER["Supabase Auth User"]
    ROLE["userRoles"]
    CUSTOMER["customers"]

    AUTH_USER --> ROLE
    AUTH_USER --> CUSTOMER

    ROLE --> ADMIN_ACCESS["Administrative Access"]
    CUSTOMER --> CUSTOMER_ACCESS["Customer Application Data"]
```

Customer and administrator permissions are separate. A customer account does not automatically receive administrative access.

---

## Database Architecture

Supabase PostgreSQL provides persistent storage for restaurant configuration, menu data, customer information, orders and reservations.

### Core database tables

| Table               | Responsibility                                    |
| ------------------- | ------------------------------------------------- |
| `customers`         | Customer information and authentication linkage   |
| `customerAddresses` | Customer delivery addresses                       |
| `cuisines`          | Cuisine definitions                               |
| `categories`        | Menu categories and cuisine relationships         |
| `menu`              | Menu items, descriptions, prices and availability |
| `orders`            | Customer order records                            |
| `orderItems`        | Individual items associated with orders           |
| `reservations`      | Customer reservation records                      |
| `tables`            | Restaurant table information                      |
| `reservationTables` | Reservation-to-table relationships                |
| `settings`          | Restaurant operating and pricing configuration    |
| `contactMessages`   | Customer contact submissions                      |
| `userRoles`         | Administrative role assignments                   |

### Entity relationships

```mermaid
erDiagram
    AUTH_USERS ||--o| CUSTOMERS : identifies
    AUTH_USERS ||--o| USER_ROLES : has
    CUSTOMERS ||--o{ CUSTOMER_ADDRESSES : owns
    CUSTOMERS ||--o{ ORDERS : places
    CUSTOMERS ||--o{ RESERVATIONS : makes

    CUISINES ||--o{ CATEGORIES : contains
    CATEGORIES ||--o{ MENU : classifies

    ORDERS ||--|{ ORDER_ITEMS : contains
    MENU ||--o{ ORDER_ITEMS : references

    RESERVATIONS ||--o{ RESERVATION_TABLES : assigns
    TABLES ||--o{ RESERVATION_TABLES : allocated_to
```

`AUTH_USERS` represents Supabase-managed authentication identities.

### Data integrity

The database uses relational constraints and foreign keys to maintain relationships between customers, menu items, orders, reservations and tables.

Examples:

- Orders reference customers.
- Order items reference their parent order and menu item.
- Categories reference cuisines.
- Menu items reference categories.
- Reservations reference customers.
- Reservation-table relationships use a junction table.

### Database access

Row Level Security is enabled on application tables.

Customer access is governed by customer ownership policies where applicable. Administrative operations use policies that verify the authenticated user's administrative role.

---

## Order Processing

The customer checkout flow uses database-backed information to validate orders.

```mermaid
flowchart TD
    START["Customer Checkout"]
    AUTH["Verify Authentication"]
    CUSTOMER["Resolve Customer Record"]
    VALIDATE["Validate Customer and Delivery Details"]
    CART["Validate Cart Items and Quantities"]
    MENU["Retrieve Menu Prices and Availability"]
    SETTINGS["Retrieve Restaurant Settings"]
    TOTAL["Calculate Order Totals"]
    CREATE["Create Order"]
    ITEMS["Create Order Items"]
    SUCCESS["Order Confirmation"]

    START --> AUTH
    AUTH --> CUSTOMER
    CUSTOMER --> VALIDATE
    VALIDATE --> CART
    CART --> MENU
    MENU --> SETTINGS
    SETTINGS --> TOTAL
    TOTAL --> CREATE
    CREATE --> ITEMS
    ITEMS --> SUCCESS
```

### Checkout validation

The customer checkout implementation includes:

- Authenticated-user verification.
- Customer identity resolution.
- Customer and delivery information validation.
- Cart item and quantity validation.
- Duplicate-item detection.
- Menu availability verification.
- Database-backed price retrieval.
- Server-side subtotal and total calculations.
- Tax and delivery-fee calculation.
- Minimum-order validation.
- Order creation linked to the customer record.

Client-submitted prices and totals are not treated as authoritative values.

### Payment processing

Cash on Delivery is the currently supported payment method.

Online payment gateway integration and payment reconciliation are future development items.

**Engineering consideration:** The current order creation flow uses best-effort cleanup if order-item insertion fails. Stronger database transaction guarantees remain part of future hardening.

---

## Reservation Management

The Customer application supports reservation submission and confirmation.

The database includes:

- Customer reservation records.
- Restaurant table records.
- Reservation-to-table relationships.

The reservation workflow is designed to connect customer booking requests with restaurant-side table administration.

The Admin reservation-management workflow and operational table allocation are still under development.

---

## Security

Security is enforced across the application and database layers.

### Authentication and authorization

- Supabase Auth manages user identities and sessions.
- Customer and administrator access are separated.
- Administrative access requires role verification.
- Protected Admin routes enforce authorization.
- Database policies restrict unauthorized access.

### Credential management

The applications use separate public and server-only configuration.

| Variable                   | Purpose                                   | Exposure             |
| -------------------------- | ----------------------------------------- | -------------------- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL                      | Public               |
| `NEXT_PUBLIC_SUPABASE_KEY` | Supabase publishable key                  | Public               |
| `SUPABASE_URL`             | Server-side Supabase project URL          | Server configuration |
| `SUPABASE_KEY`             | Privileged server-side key where required | Server-only secret   |

Privileged credentials must never be exposed through client components, browser requests or public environment variables.

### Additional safeguards

- Row Level Security.
- Foreign-key constraints.
- Customer ownership validation.
- Server-side input validation.
- Database-backed pricing.
- Administrative role verification.
- Protected authentication routes.

---

## Repository Structure

Tasty Treat is organized as a pnpm monorepo.

```text
tasty-treat/
│
├── apps/
│   │
│   ├── customer/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   └── features/
│   │   └── package.json
│   │
│   └── admin/
│       ├── public/
│       ├── src/
│       │   ├── app/
│       │   ├── components/
│       │   │   ├── layout/
│       │   │   ├── providers/
│       │   │   └── ui/
│       │   ├── data/
│       │   ├── features/
│       │   │   ├── auth/
│       │   │   ├── categories/
│       │   │   ├── cuisines/
│       │   │   ├── customers/
│       │   │   ├── dashboard/
│       │   │   ├── menu/
│       │   │   ├── orders/
│       │   │   ├── reservations/
│       │   │   ├── settings/
│       │   │   └── tables/
│       │   └── lib/
│       ├── package.json
│       └── ...
│
├── packages/
│   └── Shared packages, where applicable
│
├── pnpm-workspace.yaml
├── package.json
├── pnpm-lock.yaml
└── README.md
```

### Feature organization

The Admin application follows a feature-oriented structure.

Each integrated feature separates:

- API functions and database operations.
- TanStack Query hooks.
- Feature-specific components and pages.
- Form handling and validation.

Shared components and providers are maintained separately to avoid duplicating common application functionality.

---

## Local Development

### Prerequisites

- Node.js compatible with the project dependencies.
- pnpm.
- Git.
- A Supabase project.
- Google OAuth credentials if Google sign-in is enabled.

### 1. Clone the repository

```bash
git clone https://github.com/ashwin8223/tasty-treat.git

cd tasty-treat
```

### 2. Install dependencies

Run from the monorepo root:

```bash
pnpm install
```

### 3. Configure environment variables

Create the required `.env.local` files in the respective application directories.

See [Environment Configuration](#environment-configuration).

### 4. Run the Customer application

From the monorepo root:

```bash
pnpm --filter @tasty-treat/customer dev
```

Customer application:

```text
http://localhost:3000
```

### 5. Run the Admin application

From the monorepo root:

```bash
pnpm --filter @tasty-treat/admin dev
```

Use the development URL displayed by Next.js in the terminal. If port 3000 is occupied by the Customer application, Next.js may select another available port.

---

## Environment Configuration

Environment variables must be configured separately for the Customer and Admin applications.

### Customer application

Create:

```text
apps/customer/.env.local
```

Configure the variables required by the Customer application:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_server_side_supabase_key
```

### Admin application

Create:

```text
apps/admin/.env.local
```

Configure:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_server_side_supabase_key
```

Use the appropriate Supabase keys for the installed project configuration.

Never commit `.env.local` files or privileged credentials to source control.

### Supabase authentication configuration

In the Supabase Dashboard:

1. Configure the required authentication providers.
2. Configure Google OAuth credentials for customer Google sign-in.
3. Configure the Site URL.
4. Add the appropriate local and production callback URLs to the allowed redirect URLs.
5. Configure email delivery for password recovery in production.

The authentication callback path is:

```text
/auth/callback
```

The exact redirect URLs should match the application and environment being configured.

---

## Build and Verification

Run commands from the monorepo root.

### Customer application

Development:

```bash
pnpm --filter @tasty-treat/customer dev
```

TypeScript verification:

```bash
pnpm --filter @tasty-treat/customer exec tsc --noEmit
```

Production build:

```bash
pnpm --filter @tasty-treat/customer build
```

### Administration application

Development:

```bash
pnpm --filter @tasty-treat/admin dev
```

TypeScript verification:

```bash
pnpm --filter @tasty-treat/admin typecheck
```

Production build:

```bash
pnpm --filter @tasty-treat/admin build
```

Both applications should pass their respective checks before deployment.

---

## Deployment

### Customer application

| Component         | Platform            |
| ----------------- | ------------------- |
| Customer frontend | Vercel              |
| Backend           | Supabase            |
| Database          | Supabase PostgreSQL |
| Authentication    | Supabase Auth       |
| Source control    | GitHub              |

The Customer application is deployed at:

https://tasty-treat-website.vercel.app

The deployment is connected to the GitHub repository's `main` branch.

### Administration application

The Admin application is developed as a separate application within the same monorepo.

Its production deployment and environment configuration are part of the ongoing platform development.

### Deployment requirements

Before production deployment:

- Configure application-specific environment variables.
- Configure Supabase Site URL and redirect URLs.
- Verify authentication and authorization.
- Verify Row Level Security policies.
- Ensure privileged credentials remain server-only.
- Test customer ordering and reservation workflows.
- Test administrative management operations.
- Verify application builds and deployment behavior.

---

## Development Roadmap

The following roadmap reflects the current implementation state.

| Workstream                           | Status              |
| ------------------------------------ | ------------------- |
| Customer website                     | Implemented         |
| Responsive customer interface        | Implemented         |
| Database-backed menu                 | Implemented         |
| Cuisine and category filtering       | Implemented         |
| Search and pagination                | Implemented         |
| Shopping cart                        | Implemented         |
| Customer authentication              | Implemented         |
| Google OAuth                         | Integrated          |
| Password recovery                    | Implemented         |
| Customer account management          | Implemented         |
| Checkout and COD orders              | Implemented         |
| Order history                        | Implemented         |
| Reservation submission               | Implemented         |
| Contact form                         | Implemented         |
| Customer chatbot                     | Implemented         |
| Customer deployment                  | Deployed            |
| Admin authentication                 | Implemented         |
| Admin role verification              | Implemented         |
| Admin protected routes               | Implemented         |
| Admin theme and layout               | Implemented         |
| Category management                  | Supabase integrated |
| Cuisine management                   | Supabase integrated |
| Menu management                      | Supabase integrated |
| Restaurant settings                  | Supabase integrated |
| Table management                     | Supabase integrated |
| Demo database seeding                | Upcoming            |
| Admin order management               | Upcoming            |
| Admin reservation management         | Upcoming            |
| Customer management in Admin         | Upcoming            |
| Dashboard analytics using live data  | Upcoming            |
| Cross-application end-to-end testing | Upcoming            |
| Online payment integration           | Future              |
| Stronger transaction guarantees      | Future              |
| Expanded automated testing           | Future              |
| Production monitoring                | Future              |

---

## Ownership and License

Copyright © 2026 Ashwin. All rights reserved.

Tasty Treat, including its original source code, application architecture, custom components, documentation and project-specific implementations, is independently developed and owned by the project author.

This repository is publicly accessible for viewing and evaluation purposes.

No license or permission is granted to copy, reproduce, redistribute, publish, modify, create derivative works from, sublicense, sell, commercially exploit or otherwise use the original source code or substantial portions of this project without prior written permission from the copyright owner.

Third-party libraries, frameworks, dependencies, trademarks and other materials remain subject to their respective licenses and terms.

**License:** Proprietary — All Rights Reserved.

---

<p align="center">

**Tasty Treat**

_Good food. Great moments._

Restaurant Ordering & Management Platform

Copyright © 2026 Ashwin. All rights reserved.

</p>
