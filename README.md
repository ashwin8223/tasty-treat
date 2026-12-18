# Tasty Treat

**Restaurant Ordering and Management Platform**

Tasty Treat is a full-stack restaurant platform composed of two independently deployed web applications: a customer-facing ordering website and an administration portal. Both applications share a Supabase backend and PostgreSQL database while maintaining separate application responsibilities and access controls.

## What's New in This Version

The latest release completes the core Tasty Treat platform with improvements across the customer website and administration portal.

### Customer Website

- AI-powered chatbot integration using Google Gemini for menu assistance and recommendations.
- Customer reviews experience.
- Improved menu browsing and filtering.
- Enhanced customer-facing experience and interface refinements.

### Administration Portal

- Dedicated Reviews management module with filtering, pagination, review details and visibility controls.
- Customer Feedback analytics, including average ratings, rating distribution and top-rated dishes.
- Enhanced contact message management.
- Improved real-time notifications for incoming orders and reservations.
- Refined administrative navigation, branding and interface components.

### Platform and Security

- Chatbot usage quotas and security protections.
- Shared database types and improved workspace organization.
- Enhanced authentication, authorization and application-level refinements.

## Applications

| Application            | Description                                                                                                        | Production URL                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Customer website       | Restaurant discovery, menu browsing, cart, checkout, orders, reservations and customer account features.           | [tasty-treat-website.vercel.app](https://tasty-treat-website.vercel.app/)  |
| Administration portal  | Restaurant administration, menu and catalogue management, operational configuration and administrative workflows.  | [tasty-treat-admin.vercel.app](https://tasty-treat-admin.vercel.app/)      |

**Source repository:** [github.com/ashwin8223/tasty-treat](https://github.com/ashwin8223/tasty-treat)

Both applications are deployed separately on Vercel from the same pnpm monorepo. They communicate with the shared Supabase project; the applications do not communicate with each other through a separate application server.

---

## Contents

- [Platform Overview](#platform-overview)
- [Capabilities](#capabilities)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Authentication and Authorization](#authentication-and-authorization)
- [Data Model](#data-model)
- [Order and Reservation Workflows](#order-and-reservation-workflows)
- [Security](#security)
- [Repository Structure](#repository-structure)
- [Local Development](#local-development)
- [Environment Configuration](#environment-configuration)
- [Validation and Build](#validation-and-build)
- [Deployment](#deployment)
- [License](#license)

---

## Platform Overview

Tasty Treat separates customer-facing functionality from restaurant administration.

- **Customer website:** Provides the public restaurant experience and customer account workflows.
- **Administration portal:** Provides a separate authenticated environment for authorized restaurant administrators.
- **Shared backend:** Supabase provides authentication services, PostgreSQL persistence and database-level access control.

The applications have independent frontends and deployment targets, but use a common data platform so that customer and restaurant operations work against the same underlying records.

## Capabilities

### Customer website

The customer application includes:

- Restaurant landing and information pages.
- Database-backed menu browsing.
- Cuisine and category filtering.
- Menu search and pagination.
- Shopping cart management.
- Customer registration and sign-in using email/password and Google OAuth.
- Password recovery and reset.
- Customer profile and saved-address management.
- Checkout with customer and delivery information validation.
- Cash on Delivery (COD) order placement.
- Order confirmation and order history.
- Reservation submission.
- Contact form.
- Gemini-powered AI chatbot for menu assistance and recommendations.
- Rule-based fallback responses when AI responses are unavailable.
- Responsive interface and theme support.

**Payment scope:** Cash on Delivery is supported. Online payment gateway processing is not currently part of the implementation.

### Administration portal

The Admin application is a separate Next.js application with its own authentication and authorization flow. Its application areas include:

- Administrative sign-in, sign-out and password recovery.
- Protected routes and role verification.
- Dashboard.
- Category management.
- Cuisine management.
- Menu management and availability configuration.
- Restaurant settings.
- Table management.
- Order, reservation and customer administration areas.
- Shared application layout, navigation, theme support and reusable interface components.

Administrative access is restricted to users with the required role. Database access is also governed by Supabase Row Level Security policies.

---

## Technology Stack

| Area                              | Technologies     |
| --------------------------------- | ---------------- |
| Web framework                     | Next.js, React   |
| Language                          | TypeScript       |
| Styling                           | Tailwind CSS     |
| Workspace and package management  | pnpm workspaces  |
| Build orchestration               | Turborepo        |
| Backend platform                  | Supabase         |
| AI integration                    | Google Gemini    |
| Database                          | PostgreSQL       |
| Authentication                    | Supabase Auth    |
| Server-side auth integration      | Supabase SSR     |
| Admin server state                | TanStack Query   |
| Admin forms                       | React Hook Form  |
| Notifications                     | React Hot Toast  |
| Admin charts                      | Recharts         |
| Icons                             | Lucide React     |
| Source control                    | Git and GitHub   |
| Hosting                           | Vercel           |

The customer and Admin applications maintain their own package manifests. Dependencies used directly by an application are declared in that application's workspace package.

---

## Architecture

### System context

The two applications are independently deployed and connect to shared Supabase services.

```mermaid

flowchart TB

    C["Customers"]

    A["Restaurant administrators"]

    subgraph VERCEL["Vercel"]

        CW["Customer website<br/>Next.js application"]

        AP["Administration portal<br/>Next.js application"]

    end

    subgraph SUPABASE["Shared Supabase project"]

        AUTH["Supabase Auth"]

        DB[("PostgreSQL database")]

        RLS["Row Level Security"]

        STORAGE["Supabase Storage<br/>(where configured)"]

    end

    C --> CW

    A --> AP

    CW <--> AUTH

    AP <--> AUTH

    CW <--> DB

    AP <--> DB

    DB --- RLS

    CW -. "file access where used" .-> STORAGE

    AP -. "file access where used" .-> STORAGE

```

### Application-level architecture

Each application owns its routes, UI and application logic. Supabase is the shared backend boundary.

```mermaid

flowchart TB

    subgraph CUSTOMER["Customer application"]

        C_ROUTE["Next.js App Router"]

        C_UI["Pages and UI components"]

        C_FEATURES["Customer features"]

        C_SERVER["Server-side operations"]

        C_ROUTE --> C_UI

        C_UI --> C_FEATURES

        C_FEATURES --> C_SERVER

    end

    subgraph ADMIN["Administration application"]

        A_ROUTE["Next.js App Router"]

        A_UI["Layout and UI components"]

        A_FEATURES["Feature modules"]

        A_QUERY["TanStack Query hooks"]

        A_API["Feature API and data operations"]

        A_ROUTE --> A_UI

        A_UI --> A_FEATURES

        A_FEATURES --> A_QUERY

        A_QUERY --> A_API

    end

    subgraph BACKEND["Shared backend"]

        S_AUTH["Supabase Auth"]

        S_DB[("PostgreSQL")]

        S_RLS["RLS policies"]

    end

    C_SERVER <--> S_AUTH

    C_SERVER <--> S_DB

    A_API <--> S_AUTH

    A_API <--> S_DB

    S_DB --- S_RLS

```

### Deployment topology

```mermaid

flowchart LR

    REPO["GitHub repository<br/>main branch"]

    REPO --> VC["Vercel project<br/>Customer website"]

    REPO --> VA["Vercel project<br/>Admin portal"]

    VC --> CU["Customer production URL"]

    VA --> AU["Admin production URL"]

    CU --> SB["Shared Supabase project"]

    AU --> SB

```

The Vercel projects use the relevant application within the monorepo as their deployment target. Each deployment requires its own application-specific environment configuration.

### Architectural characteristics

- Separate customer and administrator applications.
- Shared Supabase authentication and PostgreSQL infrastructure.
- Independent application deployments.
- Feature-oriented organization within the applications.
- Feature-specific API modules, server actions, components, hooks and types.
- Shared infrastructure separated from feature-specific business operations.
- Database-enforced access control through Row Level Security.
- Server-side validation for sensitive customer operations.
- Server-side AI integration with Google Gemini.
- Cached public menu data for chatbot context.
- Usage quotas and request-rate controls for AI functionality.
- Explicit workspace dependency declarations.

---

## Authentication and Authorization

Supabase Auth manages identities and sessions for the platform. Customer and administrative authorization are distinct.

### Customer access

The customer application supports email/password authentication, Google OAuth, password recovery and session-based access. Customer business data is associated with the authenticated identity through the customer record.

### Administrative access

The Admin application has a separate sign-in experience and verifies administrative authorization using the `userRoles` table. An authenticated identity must have the required administrative role to access protected functionality.

Application route protection is complemented by database policies. Frontend route checks alone are not treated as the security boundary for database operations.

```mermaid

flowchart TD

    USER["Authenticated Supabase user"]

    ROLE["userRoles record"]

    CUSTOMER["customers record"]

    ADMIN_ACCESS["Authorized Admin access"]

    CUSTOMER_ACCESS["Customer-owned application data"]

    USER --> ROLE

    USER --> CUSTOMER

    ROLE --> ADMIN_ACCESS

    CUSTOMER --> CUSTOMER_ACCESS

```

A customer account does not automatically grant administrative privileges.

---

## Data Model

Supabase PostgreSQL stores the platform's relational application data. The principal entities include:
| Table               | Responsibility                                    |
| ------------------- | ------------------------------------------------- |
| `customers`         | Customer records and authentication linkage       |
| `customerAddresses` | Saved customer delivery addresses                 |
| `cuisines`          | Cuisine definitions                               |
| `categories`        | Menu categories and cuisine relationships         |
| `menu`              | Menu items, descriptions, prices and availability |
| `orders`            | Customer order records                            |
| `orderItems`        | Items belonging to an order                       |
| `reservations`      | Customer reservation records                      |
| `tables`            | Restaurant table information                      |
| `reservationTables` | Reservation-to-table relationships                |
| `settings`          | Restaurant operating and pricing configuration    |
| `contactMessages`   | Customer contact submissions                      |
| `userRoles`         | Administrative role assignments                   |
| `chatbotUsage` | Chatbot request usage and quota tracking |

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

    RESERVATIONS ||--o{ RESERVATION_TABLES : uses

    TABLES ||--o{ RESERVATION_TABLES : assigned

```

`AUTH_USERS` represents identities managed by Supabase Auth. The diagram describes the principal relationships; the actual database schema and constraints remain authoritative.

### Data integrity and access

Relational constraints and foreign keys maintain relationships between customers, menu items, orders, reservations and tables. Row Level Security policies control which authenticated users can access or modify records.

---

## Order and Reservation Workflows

### Customer order flow

The checkout process validates customer information and cart contents, retrieves authoritative menu and restaurant configuration data, calculates totals on the server and creates the order records.

```mermaid

flowchart TD

    START["Customer checkout"]

    AUTH["Verify authenticated user"]

    CUSTOMER["Resolve customer record"]

    INPUT["Validate customer and delivery details"]

    CART["Validate cart items and quantities"]

    MENU["Verify menu items, prices and availability"]

    SETTINGS["Retrieve restaurant settings"]

    TOTAL["Calculate order totals"]

    ORDER["Create order"]

    ITEMS["Create order items"]

    DONE["Return order confirmation"]

    START --> AUTH --> CUSTOMER --> INPUT --> CART

    CART --> MENU --> SETTINGS --> TOTAL

    TOTAL --> ORDER --> ITEMS --> DONE

```

The checkout implementation includes server-side validation, duplicate-item detection, availability checks, database-backed price retrieval, subtotal and total calculations, tax and delivery-fee calculation, and minimum-order validation. Client-submitted prices and totals are not treated as authoritative.

**Payment method:** Cash on Delivery (`cod`). The initial payment status is `pending`. Online payment processing is not implemented.

### Reservation flow

The customer application supports reservation submission and confirmation. Reservation records, restaurant tables and reservation-to-table relationships are represented in the database. Operational reservation administration and table allocation depend on the implemented Admin workflows.

---

## Security

Security controls are applied at both application and database levels.

- Supabase Auth manages authentication and sessions.
- Customer and administrator permissions are separated.
- Administrative routes verify the required role.
- Supabase Row Level Security policies restrict database access.
- Customer-owned records are subject to ownership checks.
- Sensitive checkout values are validated and calculated server-side.
- Foreign-key constraints protect relational integrity.
- Privileged credentials must remain server-side.

### AI chatbot security and usage controls

- Chatbot requests validate message content and conversation history.
- Authenticated customers and guests receive separate chatbot identities.
- Guest chatbot sessions use signed, HTTP-only cookies.
- Chatbot usage is restricted through global, identity-based and per-minute quotas.
- Database quota consumption is enforced atomically through a PostgreSQL function.
- Gemini integration and privileged Supabase operations remain server-side.
- Public chatbot menu context is cached separately from personalized customer data.

### AI chatbot usage limits

The customer chatbot integrates with Google Gemini through server-side API operations. Usage controls apply different limits depending on the environment.

| Setting               | Development | Production |
| --------------------- | ----------: | ---------: |
| Global daily requests |         500 |        100 |
| Customer daily limit  |          50 |         10 |
| Guest daily limit     |          50 |          5 |
| Requests per minute   |          10 |          3 |

Daily quotas use UTC-based windows. Requests are tracked separately for authenticated customers and guests, while a global quota controls overall usage. Quota consumption is enforced atomically through a PostgreSQL function to prevent concurrent requests from bypassing the configured limits.

### Environment variable handling

Public Supabase configuration and privileged server-side credentials must be treated differently.
| Variable                   | Purpose                                          | Exposure             |
| -------------------------- | ------------------------------------------------ | -------------------- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL                             | Public               |
| `NEXT_PUBLIC_SUPABASE_KEY` | Supabase publishable key                         | Public               |
| `SUPABASE_URL`             | Server-side Supabase project URL, where required | Server configuration |
| `SUPABASE_KEY`             | Server-side privileged key, where required       | Server-only secret   |
Never expose a privileged Supabase key through a `NEXT_PUBLIC_` variable, client component, browser request or committed source file. Use the key type and variable names required by the configured Supabase client implementation.

---

## Repository Structure

The repository is a pnpm monorepo containing the customer and Admin applications.

```text
tasty-treat/
├── apps/
│   ├── customer/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── data/                 # Shared Supabase clients and infrastructure
│   │   │   └── features/
│   │   │       ├── auth/
│   │   │       ├── chatbot/
│   │   │       ├── checkout/
│   │   │       ├── contact/
│   │   │       ├── customers/
│   │   │       ├── menu/
│   │   │       ├── orders/
│   │   │       ├── reservations/
│   │   │       └── settings/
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
│       │   └── lib/
│       └── package.json
│
├── packages/
├── supabase/
│   └── migrations/
├── pnpm-workspace.yaml
├── package.json
├── pnpm-lock.yaml
└── README.md
```

The customer application follows a feature-oriented architecture. Feature folders group related functionality and can contain API modules, server actions, components, hooks and types. The `data/` directory retains shared infrastructure, including Supabase client configurations; feature-specific business operations live within their respective feature directories. The `supabase/migrations/` directory contains version-controlled database migrations and database-side functionality.

---

## Local Development

### Prerequisites

- Node.js version compatible with the project dependencies.
- pnpm (the repository declares pnpm `10.34.9` as its package manager).
- Git.
- A Supabase project.
- Google OAuth credentials if Google sign-in is to be enabled locally.

### 1. Clone the repository

```bash

git clone https://github.com/ashwin8223/tasty-treat.git

cd tasty-treat

```

### 2. Install dependencies

Run from the repository root:

```bash

pnpm install

```

### 3. Configure environment variables

Create the application-specific `.env.local` files described in [Environment Configuration](#environment-configuration).

### 4. Start the customer application

```bash

pnpm --filter @tasty-treat/customer dev

```

The customer application uses `http://localhost:3000` by default, subject to local port availability.

### 5. Start the Admin application

In a separate terminal:

```bash

pnpm --filter @tasty-treat/admin dev

```

The Admin application is configured to use port `3001`.

---

## Environment Configuration

Configure environment variables separately for each application. Do not commit `.env.local` files.

### Customer application

Create `apps/customer/.env.local`:

```env

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url

NEXT_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key

SUPABASE_URL=your_supabase_project_url

SUPABASE_KEY=your_server_side_key_if_required

```

### Admin application

Create `apps/admin/.env.local`:

```env

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url

NEXT_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key

SUPABASE_URL=your_supabase_project_url

SUPABASE_KEY=your_server_side_key_if_required

```

Use only the variables required by the application's configured Supabase clients. Keep privileged credentials server-only.

### Supabase authentication setup

For a local or production environment:

1. Configure the authentication providers used by the application.

2. Configure Google OAuth credentials if Google sign-in is enabled.

3. Set the Supabase Site URL appropriately for the environment.

4. Add the required application callback URLs to the allowed redirect URLs.

5. Configure production email delivery for password recovery.

The authentication callback route used by the application is:

```text

/auth/callback

```

Use the correct host and callback URL for each application and environment.

---

## Validation and Build

Run commands from the monorepo root.

### Customer application

```bash
pnpm --filter @tasty-treat/customer typecheck
pnpm --filter @tasty-treat/customer lint
pnpm --filter @tasty-treat/customer build
```

### Admin application

```bash

pnpm --filter @tasty-treat/admin typecheck

pnpm --filter @tasty-treat/admin lint

pnpm --filter @tasty-treat/admin build

```

### Workspace commands

The root scripts provide workspace-level commands:

```bash

pnpm dev

pnpm build

pnpm lint

pnpm typecheck

```

Run the relevant checks before committing and deploying changes. A successful local build does not replace production environment and deployment verification.

---

## Deployment

Both applications are deployed independently through Vercel and use the same GitHub repository.
| Application           | Hosting  | Production URL                                                            |
| --------------------- | -------- | ------------------------------------------------------------------------- |
| Customer website      | Vercel   | [tasty-treat-website.vercel.app](https://tasty-treat-website.vercel.app/) |
| Administration portal | Vercel   | [tasty-treat-admin.vercel.app](https://tasty-treat-admin.vercel.app/)     |
| Backend and database  | Supabase | Shared project                                                            |
| Source control        | GitHub   | [tasty-treat repository](https://github.com/ashwin8223/tasty-treat)       |
Each Vercel project must be configured to build the appropriate workspace application and supplied with its own required environment variables. Supabase authentication redirect configuration must include the relevant production domains.

### Production deployment checklist

- Configure the correct application root and build settings for each Vercel project.
- Set the required environment variables for each application.
- Configure Supabase Site URL and allowed redirect URLs.
- Verify customer authentication and administrative role enforcement.
- Verify Row Level Security policies.
- Confirm privileged credentials are not exposed to the browser.
- Test customer ordering and reservation flows.
- Test the administrative workflows.
- Confirm production builds and deployments complete successfully.

---

## License

**Proprietary — All Rights Reserved.**

Copyright © 2026 Ashwin. All rights reserved.

The original source code, application architecture, custom components, documentation and project-specific implementations in this repository are proprietary works owned by the project author.

This repository is made publicly accessible for inspection and evaluation. Unless prior written permission is obtained from the copyright owner, no license is granted to copy, modify, distribute, publish, sublicense, sell, commercially exploit or create derivative works from the original project materials.

Third-party frameworks, libraries, dependencies, trademarks and other materials remain the property of their respective owners and are governed by their own licenses and terms. Their inclusion does not transfer ownership or grant additional rights to the original Tasty Treat materials.

See the [`LICENSE`](./LICENSE) file for the repository's license terms.

---

**Tasty Treat**  

\_\_Restaurant Ordering and Management Platform\_\_

Copyright © 2026 Ashwin. All rights reserved.
