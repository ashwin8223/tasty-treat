<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/admin/public/logo-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/admin/public/logo-light.png" />
    <img alt="Tasty Treat — A World of Global Flavors" src="./apps/admin/public/logo-light.png" width="260" />
  </picture>

  <h3>Restaurant Ordering &amp; Operations Platform</h3>

  <p>
    A dual-application Next.js monorepo powering customer ordering, table reservations, AI-assisted menu discovery, and real-time restaurant administration over a shared Supabase PostgreSQL backend.
  </p>

  <p>
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://cdn.simpleicons.org/nextdotjs/FFFFFF" />
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" width="24" height="24" alt="Next.js 16" title="Next.js 16" />
    </picture>
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" width="24" height="24" alt="React 19" title="React 19" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" width="24" height="24" alt="TypeScript" title="TypeScript" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" width="24" height="24" alt="Tailwind CSS" title="Tailwind CSS" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" width="24" height="24" alt="Supabase" title="Supabase" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" width="24" height="24" alt="PostgreSQL" title="PostgreSQL" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.simpleicons.org/googlegemini/8E75B2" width="24" height="24" alt="Google Gemini" title="Google Gemini" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.simpleicons.org/turborepo/EF4444" width="24" height="24" alt="Turborepo" title="Turborepo" />
  </p>

  <p>
    <a href="https://tasty-treat-website.vercel.app/"><strong>Customer Storefront</strong></a>
    &nbsp;·&nbsp;
    <a href="https://tasty-treat-admin.vercel.app/"><strong>Administration Portal</strong></a>
    &nbsp;·&nbsp;
    <a href="#system-architecture">Architecture</a>
    &nbsp;·&nbsp;
    <a href="#security--quota-controls">Security</a>
    &nbsp;·&nbsp;
    <a href="#local-development">Quickstart</a>
  </p>
</div>

---

## Overview & Applications

**Tasty Treat** decouples customer-facing commerce from internal restaurant operations into two independently deployed Next.js applications within a single pnpm monorepo. Both surfaces operate directly against a shared Supabase platform (Auth, PostgreSQL, Row Level Security, Realtime, and Storage) without an intermediate application-to-application API server.

| Surface                   | Workspace Package       | Local Port | SSR Auth Cookie             | Production URL                                                            |
| ------------------------- | ----------------------- | :--------: | --------------------------- | ------------------------------------------------------------------------- |
| **Customer Website**      | `@tasty-treat/customer` |   `3000`   | `tasty-treat-customer-auth` | [tasty-treat-website.vercel.app](https://tasty-treat-website.vercel.app/) |
| **Administration Portal** | `@tasty-treat/admin`    |   `3001`   | `tasty-treat-admin-auth`    | [tasty-treat-admin.vercel.app](https://tasty-treat-admin.vercel.app/)     |

---

## Table of Contents

- [What's New](#whats-new)
- [Platform Capabilities](#platform-capabilities)
- [System Architecture](#system-architecture)
- [Architectural Decisions](#architectural-decisions)
- [Authentication & Authorization](#authentication--authorization)
- [Core Operational Workflows](#core-operational-workflows)
- [Data Model](#data-model)
- [Security & Quota Controls](#security--quota-controls)
- [Technology Stack](#technology-stack)
- [Monorepo Structure](#monorepo-structure)
- [Local Development](#local-development)
- [Environment Configuration](#environment-configuration)
- [Verification & Build](#verification--build)
- [Deployment](#deployment)
- [License](#license)

---

## What's New

- **AI Menu Assistant:** Server-side Google Gemini integration providing menu guidance and dish recommendations from cached public catalog context, protected by atomic PostgreSQL quota enforcement (`consume_chatbot_quota`) and automatic rule-based fallback.
- **Customer Reviews & Feedback Analytics:** End-to-end dish review workflows (`menuReviews`) integrated with administrative review moderation and customer feedback analytics.
- **Real-Time Operational Alerts:** Live incoming order and reservation notifications in the administration portal via Supabase Realtime.
- **Workspace & Security Hardening:** Shared database types across workspaces, isolated SSR authentication cookies, fail-closed role verification, and mobile responsiveness refinements across both applications.

---

## Platform Capabilities

<table>
  <thead>
    <tr>
      <th width="50%">Customer Website (<code>apps/customer</code>)</th>
      <th width="50%">Administration Portal (<code>apps/admin</code>)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td valign="top">
        <ul>
          <li><strong>Menu Discovery:</strong> Database-backed catalog with cuisine/category filtering, search, pagination, and live availability state.</li>
          <li><strong>AI Menu Assistant:</strong> Server-side Google Gemini recommendations with automatic rule-based fallback.</li>
          <li><strong>Cart &amp; COD Checkout:</strong> Persistent cart, saved delivery addresses, server-validated Cash on Delivery (<code>cod</code>) checkout, order confirmation, and history.</li>
          <li><strong>Dining &amp; Engagement:</strong> Table reservation requests, order-linked dish reviews, and contact submissions.</li>
          <li><strong>Identity:</strong> Email/password auth, Google OAuth, password recovery, and profile management.</li>
        </ul>
      </td>
      <td valign="top">
        <ul>
          <li><strong>Operations Overview:</strong> Executive dashboard, analytics views, and real-time notifications for incoming orders and reservations.</li>
          <li><strong>Catalog &amp; Floor Control:</strong> Full CRUD for cuisines, categories, menu items (pricing and availability), and dining tables.</li>
          <li><strong>Fulfillment &amp; Dining:</strong> Live order status lifecycle management, reservation management, table allocation, and customer directory views.</li>
          <li><strong>Feedback &amp; Configuration:</strong> Reviews moderation, feedback analytics, and centralized restaurant operating/pricing settings.</li>
          <li><strong>Access Control:</strong> Role-gated portal supporting full <code>admin</code> CRUD and RLS-enforced read-only <code>demo_admin</code> access.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

> [!NOTE]
> **Payment Scope:** Cash on Delivery (`cod`) with an initial `pending` payment status is currently supported. Online payment gateway integration is outside the scope of this release.

---

## System Architecture

### Runtime & Trust-Boundary Topology

```mermaid
flowchart TB
    subgraph CLIENTS["Client Surfaces"]
        DINER["Diners<br/>Web & Mobile Browsers"]
        STAFF["Restaurant Operators<br/>Admin & Demo Admin"]
    end

    subgraph VERCEL["Vercel Edge & Application Runtime"]
        subgraph CUST_APP["@tasty-treat/customer · Next.js App Router"]
            C_UI["Storefront UI & Client State"]
            C_SA["Server Actions & Route Handlers"]
            C_AI["AI Assistant Handler & Public Menu Cache"]
        end

        subgraph ADM_APP["@tasty-treat/admin · Next.js App Router"]
            A_UI["Admin Shell & Feature Views"]
            A_STATE["TanStack Query & Realtime Listeners"]
            A_DATA["Feature API & Data Modules"]
        end
    end

    subgraph EXTERNAL["External Services"]
        GEMINI["Google Gemini API"]
        OAUTH["Google OAuth 2.0"]
    end

    subgraph SUPABASE["Shared Supabase Data & Security Plane"]
        AUTH["Supabase Auth<br/>Isolated SSR Cookies"]
        PG[("PostgreSQL<br/>15 Tables + consume_chatbot_quota RPC")]
        RLS["Row Level Security (RLS)"]
        RT["Supabase Realtime"]
        STG["Supabase Storage"]
    end

    DINER --> C_UI
    STAFF --> A_UI

    C_UI --> C_SA
    C_UI --> C_AI
    A_UI --> A_STATE --> A_DATA

    C_SA <--> AUTH
    C_SA <--> PG
    C_AI --> GEMINI
    C_AI <--> PG

    A_DATA <--> AUTH
    A_DATA <--> PG
    A_STATE <--> RT

    AUTH <--> OAUTH
    PG --- RLS
    PG --- RT
    C_SA -. "Media Assets" .-> STG
    A_DATA -. "Media Assets" .-> STG
```

### Monorepo Delivery Pipeline

```mermaid
flowchart LR
    REPO["GitHub Repository<br/>ashwin8223/tasty-treat · main"]

    REPO --> V_CUST["Vercel Project<br/>Root: apps/customer"]
    REPO --> V_ADM["Vercel Project<br/>Root: apps/admin"]

    V_CUST --> PROD_C["tasty-treat-website.vercel.app"]
    V_ADM --> PROD_A["tasty-treat-admin.vercel.app"]

    PROD_C --> SB["Shared Supabase Project<br/>Auth · PostgreSQL · RLS · Realtime"]
    PROD_A --> SB
```

---

## Architectural Decisions

| Area                        | Decision                                                                              | Rationale                                                                                                                                                                                     |
| --------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Application Topology**    | Two independent Next.js apps in one pnpm/Turborepo monorepo                           | Separates public storefront bundles, release cycles, and blast radius from administrative tooling while sharing database types and schema migrations.                                         |
| **Session Isolation**       | Distinct `@supabase/ssr` cookie names per application                                 | Prevents session overwrites and cross-app logout interference when both applications run concurrently under the same hostname during local development.                                       |
| **Authorization Model**     | Fail-closed proxy checks backed by PostgreSQL RLS                                     | UI guards and route middleware provide immediate UX feedback, while PostgreSQL RLS acts as the non-bypassable enforcement boundary for `customer`, `admin`, and read-only `demo_admin` roles. |
| **Checkout Integrity**      | Authoritative server-side price and total computation                                 | Eliminates client-side tampering by resolving menu prices, item availability, taxes, delivery fees, and minimum-order rules directly from PostgreSQL on the server.                           |
| **AI Assistant Governance** | Server-side Gemini calls, cached public menu context, and `consume_chatbot_quota` RPC | Keeps API secrets off the client, prevents PII leakage into prompts, avoids race conditions under concurrent requests, and degrades gracefully to rule-based responses.                       |

---

## Authentication & Authorization

Supabase Auth manages user identities and SSR sessions across both applications, while authorization is resolved independently per surface against `public."userRoles"` and `public.customers`.

```mermaid
flowchart TD
    REQ["Incoming Request"] --> PROXY["Next.js Proxy · SSR Session Verification"]
    PROXY --> HAS_SESSION{"Valid Supabase<br/>SSR Session?"}

    HAS_SESSION -- "No" --> LOGIN["Redirect to App Login"]
    HAS_SESSION -- "Yes" --> SURFACE{"Target Surface"}

    SURFACE -- "Customer Website" --> IS_STAFF{"Row exists in<br/>userRoles?"}
    IS_STAFF -- "Yes (Admin account)" --> REJECT_C["Sign Out & Reject Customer Login"]
    IS_STAFF -- "No (Customer)" --> ALLOW_C["Grant Customer Access<br/>RLS: owner-scoped records"]

    SURFACE -- "Admin Portal" --> ROLE_CHECK{"userRoles.role"}
    ROLE_CHECK -- "Missing / Query Error" --> FAIL_CLOSED["Fail Closed → /unauthorized"]
    ROLE_CHECK -- "admin" --> FULL_ADMIN["Full Administrative Access<br/>RLS: SELECT · INSERT · UPDATE · DELETE"]
    ROLE_CHECK -- "demo_admin" --> DEMO_ADMIN["Read-Only Demo Access<br/>RLS: mutations blocked at DB layer"]
```

> [!IMPORTANT]
> Customer accounts never inherit administrative access, and administrative accounts are explicitly blocked from customer authentication flows. Role query failures fail closed rather than defaulting to access.

---

## Core Operational Workflows

### Server-Authoritative COD Checkout

```mermaid
sequenceDiagram
    autonumber
    participant C as Customer Client
    participant S as Next.js Server Action
    participant DB as PostgreSQL (Supabase + RLS)
    participant A as Admin Portal (Realtime)

    C->>S: Submit checkout payload (delivery address + item IDs & quantities)
    S->>DB: Verify authenticated user & resolve customer record
    S->>DB: Query authoritative menu prices, availability & restaurant settings
    alt Unavailable item, duplicate line, or below minimum order
        S-->>C: Reject checkout with validation error
    else Validated order
        S->>S: Calculate subtotal, tax, delivery fee & grand total server-side
        S->>DB: Insert order (paymentMethod: cod, paymentStatus: pending)
        S->>DB: Insert order line items into orderItems
        DB-->>A: Broadcast new order event via Supabase Realtime
        S-->>C: Return persisted order confirmation
    end
```

### AI Menu Assistant & Atomic Quota Enforcement

```mermaid
sequenceDiagram
    autonumber
    participant U as Customer / Guest
    participant API as Chatbot Route Handler
    participant DB as PostgreSQL (consume_chatbot_quota)
    participant CACHE as Cached Public Menu Context
    participant AI as Google Gemini API

    U->>API: Submit prompt + conversation history
    API->>API: Validate payload & resolve identity (Auth user or signed HttpOnly guest cookie)
    API->>DB: Call consume_chatbot_quota(p_windows) for UTC daily & per-minute quotas
    alt Quota exceeded or rate-limited
        DB-->>API: Limit reached
        API-->>U: Return rule-based fallback / quota notice
    else Within quota
        API->>CACHE: Read sanitized public menu context
        API->>AI: Generate response via Gemini API
        alt Upstream success
            AI-->>API: Contextual menu recommendation
            API-->>U: Return assistant reply
        else Upstream error / timeout
            API-->>U: Return rule-based menu fallback
        end
    end
```

---

## Data Model

The `public` schema consists of **15 relational tables** and **1 PostgreSQL RPC function** (`consume_chatbot_quota`), with Row Level Security enabled across application tables and versioned migrations tracked under `supabase/migrations/`.

### Tables (15)

| Table               | Domain Responsibility                                                                                                |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `customers`         | Customer profile records linked to Supabase Auth via `authUserId`                                                    |
| `customerAddresses` | Saved customer delivery addresses linked to Supabase Auth via `userId`                                               |
| `cuisines`          | Top-level cuisine classifications                                                                                    |
| `categories`        | Menu categories scoped to cuisines (`cuisineId → cuisines.id`)                                                       |
| `menu`              | Menu items, pricing, ingredients, dietary type, media, and availability (`categoryId → categories.id`)               |
| `orders`            | Customer orders, channel, delivery metadata, status, and server-calculated totals (`customerId → customers.id`)      |
| `orderItems`        | Order line items, quantities, and price snapshots (`orderId → orders.id`, `menuItemId → menu.id`)                    |
| `menuReviews`       | Customer ratings, comments, and visibility flags per ordered dish (`orderId → orders.id`, `menuItemId → menu.id`)    |
| `reservations`      | Table/event reservation schedules, party size, type, and status (`customerId → customers.id`)                        |
| `tables`            | Physical dining table inventory, capacity, location, and base availability                                           |
| `reservationTables` | Join table mapping reservations to assigned dining tables (`reservationId → reservations.id`, `tableId → tables.id`) |
| `settings`          | Restaurant operating hours, reservation duration, tax rate, delivery fee, and minimum order amount                   |
| `contactMessages`   | Customer inquiry submissions and moderation status                                                                   |
| `userRoles`         | Administrative role assignments linked to Supabase Auth via `user_id` (`admin`, `demo_admin`)                        |
| `chatbotUsage`      | UTC-windowed AI assistant request counters for global, customer, and guest quota enforcement                         |

### Database Functions (1)

| Function                | Signature                 | Responsibility                                                                                                     |
| ----------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `consume_chatbot_quota` | `(p_windows json) → json` | Atomically evaluates and increments global, identity-level, and per-minute chatbot quota windows in `chatbotUsage` |

### Entity Relationships

```mermaid
erDiagram
    CUISINES ||--o{ CATEGORIES : contains
    CATEGORIES ||--o{ MENU : classifies
    CUSTOMERS ||--o{ ORDERS : places
    CUSTOMERS ||--o{ RESERVATIONS : submits
    ORDERS ||--|{ ORDER_ITEMS : includes
    MENU ||--o{ ORDER_ITEMS : referenced_by
    ORDERS ||--o{ MENU_REVIEWS : receives
    MENU ||--o{ MENU_REVIEWS : reviewed_by
    RESERVATIONS ||--o{ RESERVATION_TABLES : allocates
    TABLES ||--o{ RESERVATION_TABLES : assigned_to
```

_The diagram reflects the 10 declared foreign-key constraints in the `public` schema. Identity-linked tables (`customers.authUserId`, `customerAddresses.userId`, `userRoles.user_id`) associate with Supabase Auth (`auth.users`), while standalone operational tables (`settings`, `contactMessages`, `chatbotUsage`) operate outside the transactional FK graph._

---

## Security & Quota Controls

### Defense-in-Depth Controls

- **Row Level Security (RLS):** Enforced on PostgreSQL tables; customer data requires authenticated ownership (`auth.uid()`), while administrative write operations require a verified `admin` role in `userRoles`.
- **Read-Only Demo Isolation:** `demo_admin` mutations are denied at the database RLS layer rather than relying on hidden UI controls, preventing unauthorized edits and protecting production customer PII.
- **Server-Only Secrets:** Privileged Supabase credentials, Gemini API keys, and guest cookie signing secrets are restricted strictly to server execution contexts.
- **Sanitized AI Context:** Public menu context cached for the AI assistant is isolated from personalized customer records.

### AI Assistant Rate & Quota Matrix

Daily quotas reset on UTC boundaries and are enforced atomically through the `consume_chatbot_quota` PostgreSQL function to prevent concurrent requests from bypassing configured ceilings. Authenticated users and guests (tracked via signed `HttpOnly` cookies) maintain separate quota buckets beneath a shared global cap.

| Quota Control                      | Development | Production |
| ---------------------------------- | ----------: | ---------: |
| Global daily requests              |         500 |        100 |
| Authenticated customer daily limit |          50 |         10 |
| Guest daily limit                  |          50 |          5 |
| Per-minute burst limit             |          10 |          3 |

---

## Technology Stack

<table>
  <tbody>
    <tr>
      <td align="center" width="140">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://cdn.simpleicons.org/nextdotjs/FFFFFF" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" width="32" height="32" alt="Next.js" />
        </picture>
        <br /><sub><strong>Next.js 16</strong><br />App Router</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" width="32" height="32" alt="React" />
        <br /><sub><strong>React 19</strong><br />UI Runtime</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" width="32" height="32" alt="TypeScript" />
        <br /><sub><strong>TypeScript</strong><br />Strict Typing</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" width="32" height="32" alt="Tailwind CSS" />
        <br /><sub><strong>Tailwind CSS</strong><br />Styling</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" width="32" height="32" alt="Supabase" />
        <br /><sub><strong>Supabase</strong><br />Auth · RLS · Realtime</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="140">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" width="32" height="32" alt="PostgreSQL" />
        <br /><sub><strong>PostgreSQL</strong><br />Database &amp; RPCs</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.simpleicons.org/googlegemini/8E75B2" width="32" height="32" alt="Google Gemini" />
        <br /><sub><strong>Google Gemini</strong><br />AI Menu Assistant</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.simpleicons.org/reactquery/FF4154" width="32" height="32" alt="TanStack Query" />
        <br /><sub><strong>TanStack Query</strong><br />Admin Server State</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.simpleicons.org/reacthookform/EC5990" width="32" height="32" alt="React Hook Form" />
        <br /><sub><strong>React Hook Form</strong><br />Admin Forms</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.simpleicons.org/lucide/F56565" width="32" height="32" alt="Lucide React" />
        <br /><sub><strong>Lucide React</strong><br />Iconography</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="140">
        <img src="https://cdn.simpleicons.org/pnpm/F69220" width="32" height="32" alt="pnpm" />
        <br /><sub><strong>pnpm</strong><br />Workspaces</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.simpleicons.org/turborepo/EF4444" width="32" height="32" alt="Turborepo" />
        <br /><sub><strong>Turborepo</strong><br />Build Pipeline</sub>
      </td>
      <td align="center" width="140">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://cdn.simpleicons.org/vercel/FFFFFF" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" width="32" height="32" alt="Vercel" />
        </picture>
        <br /><sub><strong>Vercel</strong><br />Hosting</sub>
      </td>
      <td align="center" width="140">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" width="32" height="32" alt="Git" />
        <br /><sub><strong>Git</strong><br />Version Control</sub>
      </td>
      <td align="center" width="140">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://cdn.simpleicons.org/github/FFFFFF" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" width="32" height="32" alt="GitHub" />
        </picture>
        <br /><sub><strong>GitHub</strong><br />Source Hosting</sub>
      </td>
    </tr>
  </tbody>
</table>

**Additional Admin UI Libraries:** `Recharts` (analytics charts) · `React Hot Toast` (mutation notifications) · `@supabase/ssr` (isolated SSR cookie auth).

Each workspace application declares its direct runtime dependencies explicitly in its own `package.json`.

---

## Monorepo Structure

```text
tasty-treat/
├── apps/
│   ├── customer/                     # @tasty-treat/customer (Port 3000)
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── app/                  # App Router routes, auth callbacks & API handlers
│   │   │   ├── components/           # Shared storefront UI components
│   │   │   ├── data/                 # Supabase SSR/browser clients & shared infra
│   │   │   └── features/             # Domain modules: auth, chatbot, checkout, contact,
│   │   │                             #   customers, menu, orders, reservations, settings
│   │   └── package.json
│   └── admin/                        # @tasty-treat/admin (Port 3001)
│       ├── public/                   # Brand assets (logo-dark.png, logo-light.png)
│       ├── src/
│       │   ├── app/                  # Protected admin routes & recovery flows
│       │   ├── components/           # Layout shell, providers & UI primitives
│       │   ├── data/                 # Supabase SSR/browser clients & shared infra
│       │   ├── features/             # Domain modules: dashboard, orders, reservations,
│       │   │                         #   menu, categories, cuisines, tables, reviews, settings
│       │   └── lib/
│       └── package.json
├── packages/                         # Shared workspace packages (e.g., database types)
├── supabase/
│   └── migrations/                   # Version-controlled PostgreSQL schema & RPC migrations
├── pnpm-workspace.yaml
├── package.json
├── pnpm-lock.yaml
└── README.md
```

---

## Local Development

### Prerequisites

- **Node.js** (LTS compatible with Next.js 16 / React 19)
- **pnpm** `10.34.9` (declared via `packageManager`)
- **Supabase project** with migrations from `supabase/migrations/` applied
- **Google OAuth & Gemini credentials** where those integrations are enabled locally

### Quickstart

```bash
# 1. Clone the repository
git clone [https://github.com/ashwin8223/tasty-treat.git](https://github.com/ashwin8223/tasty-treat.git)
cd tasty-treat

# 2. Install workspace dependencies
pnpm install

# 3. Configure apps/customer/.env.local and apps/admin/.env.local (see Environment Configuration)

# 4. Run Customer Website (http://localhost:3000)
pnpm --filter @tasty-treat/customer dev

# 5. Run Administration Portal in a second terminal (http://localhost:3001)
pnpm --filter @tasty-treat/admin dev
```

Or launch all workspace apps concurrently from the root:

```bash
pnpm dev
```

---

## Environment Configuration

Configure `.env.local` independently for each application. Never commit environment files to version control.

| Variable                   | Target Apps     | Exposure           | Description                                          |
| -------------------------- | --------------- | ------------------ | ---------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL` | Customer, Admin | Public             | Supabase project URL                                 |
| `NEXT_PUBLIC_SUPABASE_KEY` | Customer, Admin | Public             | Supabase publishable (anon) key                      |
| `SUPABASE_URL`             | Customer, Admin | Server-only        | Server-side Supabase project URL (where required)    |
| `SUPABASE_KEY`             | Customer, Admin | Server-only secret | Privileged server-side Supabase key (where required) |

> [!CAUTION]
> Never expose `SUPABASE_KEY`, Google Gemini API credentials, or cookie-signing secrets through `NEXT_PUBLIC_*` variables, client components, or committed source files.

<details>
<summary><strong>View <code>.env.local</code> template &amp; Supabase Auth redirect configuration</strong></summary>

#### `apps/customer/.env.local` & `apps/admin/.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_server_side_key_if_required
```

_(Configure any additional server-only secrets required for Google Gemini inference and signed guest chatbot cookies exclusively on `@tasty-treat/customer`.)_

#### Supabase Authentication URLs

| Setting                         | Value                                                                                                                                          |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Site URL**                    | `https://tasty-treat-website.vercel.app`                                                                                                       |
| **Auth Callback Route**         | `/auth/callback`                                                                                                                               |
| **Admin Password Reset Target** | `https://tasty-treat-admin.vercel.app/reset-password`                                                                                          |
| **Allowed Redirect URLs**       | `http://localhost:3000/**`, `http://localhost:3001/**`, `https://tasty-treat-website.vercel.app/**`, `https://tasty-treat-admin.vercel.app/**` |

</details>

---

## Verification & Build

Run static checks and production builds from the repository root before merging or releasing:

```bash
# Workspace-wide checks
pnpm typecheck
pnpm lint
pnpm build

# Targeted per-app verification
pnpm --filter @tasty-treat/customer typecheck && pnpm --filter @tasty-treat/customer lint && pnpm --filter @tasty-treat/customer build
pnpm --filter @tasty-treat/admin typecheck && pnpm --filter @tasty-treat/admin lint && pnpm --filter @tasty-treat/admin build
```

---

## Deployment

Both applications deploy independently to Vercel from the `main` branch of this repository, each configured with its respective monorepo root directory and isolated environment variables.

| Component                 | Platform | Deployment Target                                                                           |
| ------------------------- | -------- | ------------------------------------------------------------------------------------------- |
| **Customer Website**      | Vercel   | `apps/customer` → [tasty-treat-website.vercel.app](https://tasty-treat-website.vercel.app/) |
| **Administration Portal** | Vercel   | `apps/admin` → [tasty-treat-admin.vercel.app](https://tasty-treat-admin.vercel.app/)        |
| **Data, Auth & Realtime** | Supabase | Shared project (`supabase/migrations/`)                                                     |

<details>
<summary><strong>Production Release Checklist</strong></summary>

- [ ] Vercel root directory, build settings, and per-app environment variables configured for both projects.
- [ ] Supabase Site URL and allowed redirect URLs match production Customer and Admin domains.
- [ ] Privileged keys verified absent from browser bundles and `NEXT_PUBLIC_*` environment variables.
- [ ] Customer sign-in, Google OAuth, password recovery, and Admin rejection verified on Customer production URL.
- [ ] Admin sign-in, password recovery, RLS write enforcement, and `demo_admin` read-only boundaries verified.
- [ ] End-to-end COD checkout, reservation submission, dish reviews, AI assistant quota limits, and Admin Realtime notifications verified.

</details>

---

## License

**Proprietary — All Rights Reserved.**

Copyright © 2026 Ashwin. All rights reserved.

The original source code, application architecture, custom components, documentation, and project-specific implementations in this repository are proprietary works owned by the copyright holder.

This repository is published for inspection and evaluation only. Without prior written permission from the copyright owner, no license is granted to copy, modify, distribute, publish, sublicense, sell, commercially exploit, or create derivative works from these materials.

Third-party frameworks, libraries, dependencies, and trademarks remain the property of their respective owners and are governed by their own licenses. See [`LICENSE`](./LICENSE) for full terms.
