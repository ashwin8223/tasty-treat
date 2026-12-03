**# Tasty Treat**

**### Restaurant Ordering & Management Platform**

**\*\*Tasty Treat\*\*** is a full-stack portfolio project built around a fictional restaurant. It demonstrates the design and development of a customer-facing restaurant application and a separate administration application, supported by a shared backend architecture.

The customer application provides restaurant discovery, menu browsing, customer authentication, ordering, reservations and account management. The wider platform is being developed with a separate administrative experience for restaurant operations.

The project uses Next.js, React, TypeScript, Supabase and PostgreSQL, with a pnpm monorepo structure.

**Live Demo:** https://tasty-treat-website.vercel.app  
**Source Code:** https://github.com/ashwin8223/tasty-treat

\> **\*\*Project status:\*\*** The customer application has reached its MVP feature-completion milestone. Final functional testing and deployment are the next steps. The administration application is a separate development workstream.

Tasty Treat is a fictional restaurant created for software development and portfolio demonstration. Its restaurant identity, location, contact details and demonstration data are fictional. The underlying application functionality and engineering work are real.

\---

**## Table of Contents**

1\. [Platform Overview]\(#platform-overview)

2\. [Applications]\(#applications)

3\. [Customer Application Features]\(#customer-application-features)

4\. [Technology Stack]\(#technology-stack)

5\. [System Architecture]\(#system-architecture)

6\. [Customer Application Architecture]\(#customer-application-architecture)

7\. [Authentication and Identity]\(#authentication-and-identity)

8\. [Database Architecture]\(#database-architecture)

9\. [Order Processing]\(#order-processing)

10\. [Reservation Management]\(#reservation-management)

11\. [Chatbot]\(#chatbot)

12\. [Security]\(#security)

13\. [Repository Organization]\(#repository-organization)

14\. [Local Development]\(#local-development)

15\. [Testing and Deployment]\(#testing-and-deployment)

16\. [Roadmap]\(#roadmap)

17\. [Ownership and Intellectual Property]\(#ownership-and-intellectual-property)

18\. [License]\(#license)

\---

**## Platform Overview**

Tasty Treat is organized around two complementary applications backed by shared infrastructure.

\| Application      | Responsibility                                                                |

\| ---------------- | ----------------------------------------------------------------------------- |

\| Customer Website | Menu discovery, authentication, ordering, reservations and account management |

\| Admin Portal     | Restaurant administration and operational management                          |

\| Shared Backend   | Authentication, database persistence and application data                     |

**### Platform objectives**

\- Deliver a cohesive online restaurant experience.

\- Demonstrate full-stack application development.

\- Maintain clear boundaries between customer and administrative functionality.

\- Use database-backed business operations and server-side validation.

\- Apply authentication, authorization and data ownership controls.

\- Establish a foundation for further development and deployment.

\---

**## Applications**

**### 1. Customer Website**

The customer website is the first completed application milestone.

**\*\*Implemented functionality\*\***

\- Responsive restaurant website.

\- Home and About pages.

\- Database-backed menu browsing.

\- Cuisine and category exploration.

\- Menu search and pagination.

\- Shopping cart management.

\- Customer registration and authentication.

\- Email/password authentication.

\- Google OAuth.

\- Password recovery and reset.

\- Checkout and COD order creation.

\- Order confirmation.

\- Customer order history.

\- Customer profile and account management.

\- Customer address management.

\- Password management.

\- Account deletion with historical record preservation.

\- Reservation submission and confirmation.

\- Contact form with server-side message submission.

\- Rule-based menu assistance chatbot.

\- Page-specific metadata and browser favicon assets.

**\*\*Current payment method:\*\*** Cash on Delivery (COD).

Online payment gateway integration is not currently implemented.

**### 2. Admin Portal**

The administration application is maintained as a separate application and development workstream.

Its intended responsibilities include:

\- Restaurant operations dashboard.

\- Menu and category administration.

\- Order management.

\- Reservation management.

\- Table and seating administration.

\- Customer information management, subject to authorization.

\- Operational statistics and analytics.

\- Restaurant configuration.

These are intended platform capabilities. Their implementation and authorization must be assessed against the current admin application before being described as completed.

**### 3. Shared Backend**

Supabase provides the shared backend infrastructure:

\- PostgreSQL database.

\- Authentication services.

\- Persistent application data.

\- Shared customer, menu, order and reservation records.

\- Storage services where required.

\---

**## Customer Application Features**

\| Capability                    | Status      |

\| ----------------------------- | ----------- |

\| Responsive customer website   | Implemented |

\| Menu retrieval from Supabase  | Implemented |

\| Cuisine and category browsing | Implemented |

\| Menu search and pagination    | Implemented |

\| Shopping cart                 | Implemented |

\| Email/password authentication | Implemented |

\| Google OAuth                  | Integrated  |

\| Password recovery and reset   | Implemented |

\| Customer identity linkage     | Implemented |

\| Checkout validation           | Implemented |

\| COD order creation            | Implemented |

\| Order confirmation            | Implemented |

\| Customer order history        | Implemented |

\| Profile management            | Implemented |

\| Address management            | Implemented |

\| Password management           | Implemented |

\| Account deletion              | Implemented |

\| Reservation submission        | Implemented |

\| Reservation confirmation      | Implemented |

\| Contact form                  | Implemented |

\| Rule-based chatbot            | Implemented |

\| Page metadata and favicon     | Implemented |

\| Final functional verification | Pending     |

\| Production deployment         | Pending     |

\---

**## Technology Stack**

**### Customer application**

\| Technology        | Responsibility                             |

\| ----------------- | ------------------------------------------ |

\| Next.js 16        | Full-stack framework and App Router        |

\| React 19          | Component-based user interface             |

\| TypeScript        | Static typing                              |

\| Tailwind CSS 4    | Styling and responsive layouts             |

\| Supabase          | Backend services and database connectivity |

\| Supabase Auth     | Authentication and session management      |

\| PostgreSQL        | Relational database                        |

\| \`@supabase/ssr\`   | Cookie-aware Supabase clients              |

\| Google OAuth      | Federated authentication                   |

\| \`react-hot-toast\` | User notifications                         |

\| pnpm              | Package management                         |

\| Git and GitHub    | Version control                            |

**### Administration application**

The administration application is maintained separately from the customer application. Its implementation-specific framework, dependencies and versions should be documented from its own package manifest.

**### Infrastructure**

\| Technology     | Responsibility                       |

\| -------------- | ------------------------------------ |

\| Supabase       | Managed backend infrastructure       |

\| Vercel         | Planned customer application hosting |

\| GitHub         | Source control                       |

\| Docker         | Future containerization              |

\| GitHub Actions | Planned CI/CD automation             |

\---

**## System Architecture**

The platform follows a two-application architecture backed by shared services.

\`\`\`mermaid

flowchart TB

    CUSTOMER["Customers"]

    STAFF["Restaurant Staff"]

    subgraph APPS["Tasty Treat Applications"]

        CUSTOMER_APP["Customer Website"]

        ADMIN_APP["Admin Portal"]

    end

    subgraph BACKEND["Shared Backend"]

        AUTH["Supabase Auth"]

        DB[("Supabase PostgreSQL")]

        STORAGE["Supabase Storage"]

    end

    CUSTOMER --> CUSTOMER_APP

    STAFF --> ADMIN_APP

    CUSTOMER_APP --> AUTH

    CUSTOMER_APP --> DB

    CUSTOMER_APP --> STORAGE

    ADMIN_APP --> AUTH

    ADMIN_APP --> DB

    ADMIN_APP --> STORAGE

\`\`\`

**### Architectural boundaries**

\| Layer                  | Responsibility                              |

\| ---------------------- | ------------------------------------------- |

\| Presentation           | Customer and administrative interfaces      |

\| Routing                | Application navigation and page composition |

\| Authentication         | Identity verification and session handling  |

\| Authorization          | Role and resource access enforcement        |

\| Application operations | Business rules and server-side validation   |

\| Data access            | Database queries and data retrieval         |

\| Persistence            | PostgreSQL relational data                  |

\| Storage                | Application assets and uploaded files       |

\---

**## Customer Application Architecture**

The customer application uses the Next.js App Router with React components and server-side application operations.

\`\`\`mermaid

flowchart TB

    USER["Customer"]

    BROWSER["Browser"]

    subgraph APP["Customer Next.js Application"]

        UI["React UI and Components"]

        ROUTER["App Router"]

        AUTH_CLIENT["Supabase Auth Integration"]

        SERVER_OPS["Server Actions and API Routes"]

        DATA_LAYER["Data Access Layer"]

        PROXY["Session Refresh Proxy"]

        CHATBOT["Chatbot Components"]

    end

    subgraph SERVICES["Backend Services"]

        AUTH["Supabase Auth"]

        GOOGLE["Google OAuth"]

        DB[("Supabase PostgreSQL")]

    end

    USER --> BROWSER

    BROWSER --> UI

    UI --> ROUTER

    UI --> AUTH_CLIENT

    UI --> SERVER_OPS

    UI --> CHATBOT

    AUTH_CLIENT <--> AUTH

    AUTH <--> GOOGLE

    PROXY <--> AUTH

    SERVER_OPS --> DATA_LAYER

    DATA_LAYER --> DB

    CHATBOT --> DB

\`\`\`

**### Customer application responsibilities**

\- Render customer-facing pages and reusable components.

\- Handle authenticated customer interactions.

\- Validate submitted information through trusted server-side operations.

\- Retrieve menu and restaurant information.

\- Create customer orders using authoritative database values.

\- Maintain customer-specific data access restrictions.

\- Provide navigation and customer assistance.

**### Server-side operations**

Server actions are organized under the customer application's data layer. Privileged operations remain server-side and validate the relevant user identity and submitted data.

\---

**## Authentication and Identity**

Supabase Auth manages customer identity and authentication.

The customer application supports:

\- Google OAuth.

\- Email/password authentication.

\- Password recovery and reset.

\- Cookie-based session handling.

\- Authentication identity linkage to application customer records.

**### Customer identity model**

Authentication identity and application customer identity are maintained separately.

\- Supabase Auth identifies a user using a UUID.

\- The \`customers\` table retains its numeric customer ID.

\- \`customers.authUserId\` links the customer record to the Supabase Auth identity.

\- Orders and reservations reference the application customer record.

**### Account deletion and historical data**

Account deletion is designed to preserve historical business records.

The application removes the customer's authentication identity and associated account information while anonymizing the customer record where historical orders and reservations depend on it.

This avoids unintentionally deleting historical order and reservation relationships.

**### Administrative identity**

Administrative access must be independently authorized.

Customer authentication alone must never grant administrative permissions.

\---

**## Database Architecture**

Supabase PostgreSQL provides relational persistence for restaurant, customer, ordering, reservation and configuration data.

**### Core entities**

\| Entity              | Responsibility                                 |

\| ------------------- | ---------------------------------------------- |

\| \`customers\`         | Customer records and authentication linkage    |

\| \`cuisines\`          | Cuisine definitions                            |

\| \`categories\`        | Menu categories                                |

\| \`menu\`              | Dishes, pricing and availability               |

\| \`orders\`            | Customer order records                         |

\| \`orderItems\`        | Items associated with an order                 |

\| \`reservations\`      | Customer reservation records                   |

\| \`tables\`            | Restaurant table information                   |

\| \`reservationTables\` | Reservation-to-table relationships             |

\| \`settings\`          | Restaurant operating and pricing configuration |

**### Relationship overview**

\`\`\`mermaid

erDiagram

    AUTH_USERS ||--o| CUSTOMERS : identifies

    CUSTOMERS ||--o{ ORDERS : places

    CUSTOMERS ||--o{ RESERVATIONS : makes

    CUISINES ||--o{ CATEGORIES : contains

    CATEGORIES ||--o{ MENU : classifies

    ORDERS ||--|{ ORDER_ITEMS : contains

    MENU ||--o{ ORDER_ITEMS : references

    RESERVATIONS ||--o{ RESERVATION_TABLES : assigns

    TABLES ||--o{ RESERVATION_TABLES : allocated_to

\`\`\`

\`AUTH_USERS\` represents Supabase-managed authentication records, not a separately maintained application table.

**### Data integrity considerations**

\- Customer IDs remain numeric at the application level.

\- Supabase Auth UUIDs are linked through \`customers.authUserId\`.

\- Orders reference customers through \`customerId\`.

\- Order items reference orders and menu items.

\- Reservation-table associations use a junction table.

\- Checkout retrieves authoritative menu pricing and availability.

\- Checkout totals are calculated server-side using database-backed pricing and restaurant settings.

\---

**## Order Processing**

Checkout validates submitted information on the server and uses authoritative database values instead of trusting client-submitted prices or totals.

\`\`\`mermaid

flowchart TD

    START["Customer starts checkout"]

    AUTH["Verify authenticated user"]

    CUSTOMER["Resolve linked customer"]

    DETAILS["Validate checkout details"]

    CART["Validate cart items and quantities"]

    PRICE["Retrieve authoritative menu prices"]

    SETTINGS["Retrieve restaurant settings"]

    TOTAL["Calculate subtotal, tax and total"]

    ORDER["Create order record"]

    ITEMS["Create order-item records"]

    SUCCESS["Return order confirmation"]

    START --> AUTH

    AUTH --> CUSTOMER

    CUSTOMER --> DETAILS

    DETAILS --> CART

    CART --> PRICE

    PRICE --> SETTINGS

    SETTINGS --> TOTAL

    TOTAL --> ORDER

    ORDER --> ITEMS

    ITEMS --> SUCCESS

\`\`\`

**### Current checkout safeguards**

\- Server-side authenticated-user verification.

\- Customer identity resolved through authenticated identity.

\- Input validation for customer and delivery information.

\- Cart item and quantity validation.

\- Duplicate-item detection.

\- Menu availability verification.

\- Database-backed price retrieval.

\- Server-side total calculation.

\- Minimum-order and delivery-fee validation.

\- Order creation linked to the existing customer record.

**### Payment handling**

The current checkout supports Cash on Delivery.

\- Payment method: \`cod\`

\- Initial payment status: \`pending\`

\- Online payment gateway: Not implemented.

The administrative application is expected to support subsequent order and payment-status management.

**\*\*Known engineering consideration:\*\*** The current order creation flow uses best-effort cleanup if order-item insertion fails. Full database transaction boundaries and payment reconciliation remain future hardening work.

\---

**## Reservation Management**

The customer application provides reservation submission and confirmation experiences.

The database model includes:

\- Customer reservation records.

\- Restaurant table information.

\- Reservation-to-table associations through \`reservationTables\`.

The reservation workflow connects customer booking requests with the shared reservation data model.

\`\`\`mermaid

flowchart TD

    CUSTOMER["Customer"]

    REQUEST["Reservation Request"]

    VALIDATION["Validate Booking Details"]

    RECORD["Create Reservation"]

    CONFIRMATION["Reservation Confirmation"]

    ADMIN["Future Admin Reservation Management"]

    CUSTOMER --> REQUEST

    REQUEST --> VALIDATION

    VALIDATION --> RECORD

    RECORD --> CONFIRMATION

    RECORD --> ADMIN

\`\`\`

Detailed restaurant-side reservation administration and operational table allocation remain part of the wider platform development.

\---

**## Chatbot**

The customer website includes a rule-based chatbot intended to assist visitors with common restaurant questions and menu discovery.

The chatbot is modularized into reusable components, a custom React hook, constants, types and utility functions.

**### Chatbot responsibilities**

\| Module                    | Responsibility                              |

\| ------------------------- | ------------------------------------------- |

\| \`Chatbot.tsx\`             | Main chatbot composition                    |

\| \`ChatHeader.tsx\`          | Chat header and close control               |

\| \`ChatMessages.tsx\`        | Message rendering and recommendations       |

\| \`ChatInput.tsx\`           | Message input and submission                |

\| \`ChatLauncher.tsx\`        | Chat open/close launcher                    |

\| \`useChatbot.ts\`           | Message state and conversation handling     |

\| \`message-utils.ts\`        | Intent matching and replies                 |

\| \`recommendation-utils.ts\` | Menu filtering and recommendation selection |

\| \`constants.ts\`            | Suggested questions and chatbot intents     |

\| \`types.ts\`                | Shared chatbot types                        |

The current chatbot uses predefined intent patterns and menu recommendations. LLM-based conversational capabilities are not part of the current implementation.

\---

**## Security**

Security is treated as an application-wide responsibility.

**### Current approach**

\- Supabase Auth manages customer identity and authentication sessions.

\- Server-side operations verify authenticated users.

\- Customer records are linked using verified authentication identities.

\- Checkout validates user input and database-backed pricing on the server.

\- Privileged Supabase credentials are restricted to server-side code.

\- Database policies restrict public access.

\- Account operations preserve historical business records.

**### Credential separation**

\| Credential                 | Purpose                           | Exposure             |

\| -------------------------- | --------------------------------- | -------------------- |

\| \`NEXT_PUBLIC_SUPABASE_URL\` | Supabase project endpoint         | Public configuration |

\| \`NEXT_PUBLIC_SUPABASE_KEY\` | Supabase publishable key          | Public configuration |

\| \`SUPABASE_KEY\`             | Privileged server-side operations | Server-only secret   |

The privileged secret must never be exposed through client components, browser requests, public environment variables or committed source code.

The privileged server-side client can bypass Row Level Security. Operations using it must verify identity, authorization and resource ownership in trusted server-side code.

**### Customer and administrator separation**

The customer and administration applications must enforce separate authorization policies.

Important controls include:

\- Role-based access control.

\- Server-side authorization.

\- Row Level Security.

\- Customer ownership validation.

\- Administrative route protection.

\- Secure handling of privileged credentials.

\- Restricted demonstration account permissions.

\---

**## Repository Organization**

Tasty Treat uses a pnpm monorepo structure.

\`\`\`text

tasty-treat/

├── apps/

│   ├── customer/

│   │   ├── public/

│   │   ├── src/

│   │   │   ├── app/

│   │   │   ├── components/

│   │   │   ├── data/

│   │   │   └── features/

│   │   ├── package.json

│   │   └── ...

│   └── admin/

│       └── Administration application

├── packages/

│   └── Shared packages, where applicable

├── pnpm-workspace.yaml

├── package.json

├── pnpm-lock.yaml

└── README.md

\`\`\`

The tree illustrates the workspace organization. Individual application directories may contain additional files and modules.

**### Customer application organization**

The customer application separates routing, reusable components, data operations and feature-specific functionality.

\`\`\`text

apps/customer/src/

├── app/

│   ├── about/

│   ├── account/

│   ├── api/

│   ├── auth/

│   ├── cart/

│   ├── checkout/

│   ├── contact/

│   ├── forgot-password/

│   ├── login/

│   ├── menu/

│   ├── orders/

│   ├── reservations/

│   ├── reset-password/

│   ├── layout.tsx

│   ├── page.tsx

│   └── not-found.tsx

├── components/

├── data/

│   └── actions/

└── features/

\`\`\`

\---

**## Local Development**

**### Prerequisites**

\- Node.js compatible with the project.

\- pnpm.

\- Git.

\- Supabase project.

\- Google OAuth credentials if Google sign-in is enabled.

**### 1. Clone the repository**

\`\`\`bash

git clone https\://github.com/ashwin8223/tasty-treat.git

cd tasty-treat

\`\`\`

**### 2. Install dependencies**

From the monorepo root:

\`\`\`bash

pnpm install

\`\`\`

**### 3. Configure environment variables**

Create \`.env.local\` in the customer application directory.

\`\`\`env

\# Supabase project configuration

SUPABASE_URL=your_supabase_project_url

SUPABASE_KEY=your_supabase_secret_key

\# Public Supabase configuration

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url

NEXT_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key

\`\`\`

Use the actual variable names expected by the application configuration. Never commit actual credentials or \`.env.local\`.

**### 4. Configure authentication**

In the Supabase Dashboard:

1\. Enable the authentication providers required by the application.

2\. Configure Google OAuth credentials if Google sign-in is used.

3\. Set the application Site URL.

4\. Add the local callback URL to the allowed redirect URLs.

Local callback URL:

\`\`\`text

http\://localhost:3000/auth/callback

\`\`\`

**### 5. Start the customer application**

From the monorepo root:

\`\`\`bash

pnpm --filter @tasty-treat/customer dev

\`\`\`

Open:

\`\`\`text

http\://localhost:3000

\`\`\`

**### 6. Run TypeScript checks**

\`\`\`bash

pnpm --filter @tasty-treat/customer exec tsc --noEmit

\`\`\`

**### 7. Create a production build**

\`\`\`bash

pnpm --filter @tasty-treat/customer build

\`\`\`

The administration application has its own development and configuration requirements.

\---

**## Testing and Deployment**

**### Current milestone**

The customer application has reached MVP feature completion and is deployed to Vercel. The following manual production verification has been completed; additional production-readiness checks remain.

**\*\*Manual production verification completed\*\***

\- Existing-customer Google sign-in.

\- New-customer Google sign-up and Supabase customer-record creation.

\- Email/password login.

\- Password recovery email delivery and password reset.

\- Session persistence after refresh and reopening the browser tab.

\- Sign-out and protected-page access behavior.

These checks were performed manually in the production browser. They do not represent an automated test suite.

**\*\*Technical verification\*\***

\- TypeScript checks.

\- Production build.

\- Environment variable configuration.

\- Supabase authentication redirect configuration.

\- Database access and Row Level Security review.

\- Verification that privileged credentials are not exposed.

\- Production deployment smoke tests.

**### Customer production deployment**

\| Component            | Platform            |

\| -------------------- | ------------------- |

\| Customer application | Vercel              |

\| Database             | Supabase PostgreSQL |

\| Authentication       | Supabase Auth       |

\| Source control       | GitHub              |

The customer application is deployed at https://tasty-treat-website.vercel.app. The deployment is connected to the GitHub main branch, so pushes to main trigger a Vercel production deployment. A custom domain can be configured later if required.

**### Deployment considerations**

\- Configure production environment variables in the hosting platform.

\- Configure Supabase production Site URL and allowed redirect URLs.

\- Verify OAuth callback behavior.

\- Confirm that privileged credentials remain server-only.

\- Test authentication, ordering and reservations in the deployed environment.

\- Use fictional demonstration data.

\- Avoid real customer transactions.

The customer application is deployed and the authentication smoke tests listed above have passed. Broader production-readiness checks remain ongoing.

\---

**## Roadmap**

\| Workstream                           | Status                          |

\| ------------------------------------ | ------------------------------- |

\| Customer website and responsive UI   | Implemented                     |

\| Database-backed menu                 | Implemented                     |

\| Menu search and filtering            | Implemented                     |

\| Cart experience                      | Implemented                     |

\| Customer authentication              | Implemented                     |

\| Google OAuth                         | Implemented                     |

\| Account management                   | Implemented                     |

\| Checkout and COD order creation      | Implemented                     |

\| Order history                        | Implemented                     |

\| Reservation submission               | Implemented                     |

\| Contact form                         | Implemented                     |

\| Chatbot modularization               | Implemented                     |

\| Metadata and favicon                 | Implemented                     |

\| Customer MVP functional verification | Pending                         |

\| Customer production deployment       | Pending                         |

\| Admin application                    | Separate development workstream |

\| Menu administration                  | Planned / to be verified        |

\| Order management                     | Planned / to be verified        |

\| Reservation administration           | Planned / to be verified        |

\| Operational analytics                | Planned / to be verified        |

\| Online payment integration           | Planned                         |

\| Stronger transaction guarantees      | Planned                         |

\| Expanded automated testing           | Planned                         |

\| Docker workflow                      | Planned                         |

\| GitHub Actions CI/CD                 | Planned                         |

\| Production monitoring                | Planned                         |

\---

**## Ownership and Intellectual Property**

**\*\*Tasty Treat, including its original source code, application architecture, custom components, documentation and project-specific implementations, is independently developed and owned by the project author.\*\***

Copyright notice:

\> Copyright © 2026 Ashwin. All rights reserved.

This repository is provided for viewing and evaluation purposes only.

No license or permission is granted to copy, reproduce, redistribute, publish, modify, create derivative works from, sublicense, sell, commercially exploit, or otherwise use the source code or substantial portions of this project without prior written permission from the copyright owner.

Public repository visibility does not grant permission to reuse, copy, modify, redistribute or claim this project or its original code as another person's work.

Third-party libraries, frameworks, dependencies, trademarks and other materials remain subject to their respective owners' licenses and terms.

The copyright owner retains all rights not expressly granted.

\---

**## License**

**\*\*Proprietary — All Rights Reserved\*\***

Copyright © 2026 Ashwin.

This project is not open source and is not offered under an MIT, Apache, GPL or other open-source license.

All rights to the original project source code and original project-specific materials are reserved by the copyright owner.

See the repository's \`LICENSE\` file for the applicable terms.

\---

\<div align="center">

**### Tasty Treat**

_\_Good food. Great moments.\__

**\*\*Restaurant Ordering & Management Platform\*\***

Copyright © 2026 Ashwin. All rights reserved.

\</div>
