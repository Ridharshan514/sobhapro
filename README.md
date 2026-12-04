# SobhaPro — Cross-Border Property Advisory Platform

A production property advisory web application serving investors operating between **Sri Lanka and the UAE**. The platform combines an interactive scroll-driven 3D WebGL homepage, a searchable property catalog, validated customer enquiry workflows, and a role-based staff administration portal.

- **Live Website:** https://www.sobhapro.com
- **Repository Scope:** This public portfolio repository contains the complete, sanitized **React + TypeScript frontend** and detailed **full-stack architecture documentation**. To protect the live business and its production infrastructure, the private backend repository (database migrations, Row-Level Security policies, Deno serverless functions, and environment secrets) is intentionally excluded.

---

## Purpose and Problem Solved

Cross-border real estate investors moving capital between Sri Lanka and the UAE need clear advisory information, verified property listings, and structured enquiry follow-up. Before this platform, property showcases and client inquiries were fragmented across static channels.

SobhaPro unifies:
- **Client-facing discovery:** Interactive brand storytelling, advisory service breakdowns, and live property galleries with AED pricing across sale, long-term rent, and short-term rent categories.
- **Structured lead capture:** Validated enquiry and newsletter workflows that persist leads reliably and trigger staff email notifications.
- **Self-service staff operations:** An authenticated admin portal where staff manage property listings, multi-image galleries, customer enquiry statuses, and team access without touching source code.

---

## Key Features

### Public Website
- **Adaptive 3D WebGL Homepage:** Separate desktop and mobile implementations. Desktop uses a lazy-loaded, scroll-driven Three.js / React Three Fiber scene with a Draco-compressed architectural GLB model and GSAP animations; mobile uses a dedicated lightweight hero and background experience for smooth performance.
- **Property Catalog & Detail Galleries:** Filterable property browsing (`sale`, `rent`, `short_term_rent`) with multi-image galleries, dimensions, amenities, status badges, and AED pricing.
- **Enquiry & Newsletter Forms:** Client-side Zod validation paired with server-side validation, sanitization, persistence, and optional staff email notifications.
- **SEO & Discoverability:** Per-page dynamic metadata, JSON-LD structured data (`SEOHead.tsx`), Open Graph tags, `sitemap.xml`, and `robots.txt`.

### Authenticated Staff Portal
- **Role-Based Access Control:** Email/password authentication with persisted sessions, protected route guards, and database-driven `admin` / `super_admin` roles.
- **Property Management:** Create, edit, and delete listings via slide-over form sheets (`PropertyFormSheet.tsx`), with multi-image upload, reordering, and primary image selection (`MultiImageUpload.tsx`, supporting up to 5 images at 2 MiB each on the client).
- **Enquiry Management:** View incoming client enquiries, update follow-up statuses, and remove resolved or spam records.
- **Team & Account Settings:** Super-admin team provisioning and role management, staff activity logs, profile/password updates, notification preferences, and theme settings.

---

## Technology Stack

| Layer | Technologies | Role in Project |
| :--- | :--- | :--- |
| **Frontend Core** | React 18, TypeScript 5.8, Vite 5 (SWC) | SPA architecture, type safety, fast HMR & production bundling |
| **Routing** | React Router 6 | Public routes, protected admin routes, and 404 fallback |
| **Styling & UI** | Tailwind CSS 3, shadcn/ui, Radix UI, Lucide | Accessible component primitives, theme tokens, responsive layout |
| **3D & Motion** | Three.js, React Three Fiber, Drei, GSAP, Framer Motion | Scroll-driven 3D GLB building scene and interface transitions |
| **Forms & Validation** | Zod, React Hook Form | Schema-driven validation and form state management |
| **Data & State** | `@supabase/supabase-js`, TanStack Query 5 | Auth sessions, typed database queries, storage uploads, edge function calls |
| **Backend (Private)** | Managed PostgreSQL (Supabase / Lovable Cloud), Deno Edge Functions | Relational schema, RLS authorization, storage bucket, and 4 serverless endpoints |
| **Email & Tooling** | Resend (server-side), ESLint 9 | Automated enquiry email notifications and static code analysis |

---

## System Architecture

The frontend SPA communicates with a managed backend through typed SDK calls and HTTPS serverless endpoints. Public visitors browse listings and submit enquiries, while authenticated staff access protected routes backed by database-enforced Row-Level Security (RLS).

```mermaid
flowchart TD
    Visitor[Public Visitor Browser] --> SPA[React + TypeScript SPA]
    Staff[Staff Browser] --> SPA

    SPA --> Visuals[Three.js / R3F / GSAP / Framer Motion]
    SPA --> SDK[Supabase JS Client]

    SDK --> Auth[Managed Email/Password Auth]
    Auth --> RoleCheck[Database Role Lookup & AdminGuard]
    RoleCheck --> AdminUI[Protected Staff Portal]

    SDK --> DBAPI[PostgREST API with RLS]
    DBAPI --> PG[(PostgreSQL Database)]

    SDK --> Storage[Public Property-Images Bucket]

    SDK --> EdgePublic[Serverless Form Functions]
    EdgePublic --> Validate[Server Validation & Sanitization]
    Validate --> PG
    Validate --> Mail[Resend Email Notifications]

    SDK --> EdgeAdmin[Serverless Admin Provisioning]
    EdgeAdmin --> VerifyAdmin[Caller & Super-Admin Verification]
    VerifyAdmin --> Auth
    VerifyAdmin --> PG
```

---

## Project Directory Structure

```text
sobhapro-portfolio/
├── public/
│   ├── models/building.glb          # Draco-compressed 3D architectural model
│   ├── videos/burj-al-arab.mp4      # Media asset
│   ├── favicon.png, og-image.png    # Brand and Open Graph imagery
│   ├── robots.txt, sitemap.xml      # Search engine crawl configuration
├── src/
│   ├── assets/                      # Bundled photography and SobhaPro logo
│   ├── components/
│   │   ├── 3d/                      # ScrollBuilding, MobileHero, MobileBuildingBackground, LoadingScreen
│   │   ├── admin/                   # AdminGuard, AdminLayout, PropertyFormSheet, MultiImageUpload, settings
│   │   ├── layout/                  # Shared navigation bar, footer, and page wrappers
│   │   ├── scrollytelling/          # Scroll scene and overlay components
│   │   ├── seo/                     # SEOHead metadata and JSON-LD structured data
│   │   └── ui/                      # Reusable shadcn/ui & Radix primitives
│   ├── hooks/                       # useAuth, useActivityLog, useScrollReveal, viewport & toast hooks
│   ├── integrations/supabase/       # Typed Supabase client and generated database types
│   ├── lib/                         # Zod validation schemas (validations.ts) and utilities
│   ├── pages/
│   │   ├── admin/                   # AdminLogin, Dashboard, Properties, Enquiries, Settings, Team
│   │   └── *.tsx                    # Home, About, Services, Properties, PropertyDetail, Contact, Legal
│   ├── App.tsx                      # Root providers and route table
│   ├── main.tsx                     # Application bootstrap
│   └── index.css                    # Tailwind directives and design tokens
├── .env.example                     # Placeholder environment configuration
├── package.json                     # Dependencies and scripts
├── tailwind.config.ts               # Tailwind theme and animation setup
├── vite.config.ts                   # Vite build configuration
├── CONTRIBUTING.md                  # Review and contribution guidelines
├── SECURITY.md                      # Vulnerability reporting and credential boundaries
└── LICENSE                          # All rights reserved notice
```

---

## Frontend Architecture

- **Entry & Routing (`src/main.tsx`, `src/App.tsx`):** Wraps the application in `QueryClientProvider`, `AuthProvider`, `TooltipProvider`, and toast notifications. Routes are cleanly split between public pages (`/`, `/about`, `/services`, `/properties`, `/property/:id`, `/contact`, `/privacy-policy`, `/terms-of-service`) and guarded staff routes (`/admin/*`).
- **Adaptive 3D Homepage (`src/pages/HomePage.tsx`):** Detects viewport size to lazy-load the Three.js `ScrollBuilding` experience on desktop while serving `MobileHero` and `MobileBuildingBackground` on mobile devices to avoid unnecessary GPU overhead.
- **Property Browsing (`src/pages/PropertiesPage.tsx`, `src/pages/PropertyDetailPage.tsx`):** Reads typed listing records directly via the Supabase client and renders responsive galleries, feature breakdowns, and direct contact links.
- **Admin Workflows (`src/components/admin/`):** Uses `PropertyFormSheet.tsx` for create/edit operations and `MultiImageUpload.tsx` for uploading, reordering, and designating primary listing photos in object storage.
- **Validation (`src/lib/validations.ts`):** Centralizes Zod schemas for enquiry and form inputs to provide immediate, accessible feedback before network requests are dispatched.

---

## Backend & Serverless Architecture Overview

*(Maintained in the private production repository to protect business infrastructure.)*

In production, four Deno TypeScript serverless functions handle write-sensitive and privileged workflows:

| Endpoint | Responsibility |
| :--- | :--- |
| `submit-enquiry` | Validates and sanitizes contact page submissions, persists the enquiry to PostgreSQL, and triggers a staff notification email via Resend. |
| `submit-homepage-contact` | Combines and validates homepage contact fields, stores the enquiry, and optionally emails staff. |
| `subscribe-newsletter` | Normalizes and validates subscriber emails, handles duplicate detection, and inserts new subscribers. |
| `create-admin` | Verifies the caller's authenticated session and `super_admin` database role, creates a confirmed admin account, assigns its role, and records an audit trail entry (rolling back account creation if role assignment fails). |

Enquiries are persisted before attempting email delivery so transient mail errors do not cause lead loss.

---

## Database Architecture Overview

*(Production SQL migrations and RLS policies are kept private; typed table definitions remain visible in `src/integrations/supabase/types.ts`.)*

The relational PostgreSQL schema consists of seven core tables:

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : "1:1 user_id"
    AUTH_USERS ||--o{ USER_ROLES : "has roles"
    AUTH_USERS ||--o| NOTIFICATION_PREFERENCES : "configures"

    PROFILES {
        uuid id PK
        uuid user_id UK
        string full_name
        string email
    }
    USER_ROLES {
        uuid id PK
        uuid user_id
        enum role
        boolean is_super_admin
    }
    PROPERTIES {
        uuid id PK
        string title
        numeric price
        string location
        enum listing_type
        string status
        string[] images
    }
    ENQUIRIES {
        uuid id PK
        string name
        string email
        string jurisdiction
        string message
        string status
    }
    NEWSLETTER_SUBSCRIBERS {
        uuid id PK
        string email UK
        timestamp subscribed_at
    }
    ACTIVITY_LOGS {
        uuid id PK
        string admin_email
        string action
        jsonb details
        timestamp created_at
    }
    NOTIFICATION_PREFERENCES {
        uuid id PK
        uuid user_id UK
        boolean email_notifications
    }
```

- **Database Helpers:** Server-side SQL helper functions (`has_role`, `is_super_admin`, `handle_new_user`, and `update_updated_at_column`) standardize role checks, profile creation triggers, and timestamp maintenance.
- **Row-Level Security:** All application tables have RLS enabled so administrative reads and writes (such as viewing enquiries, managing roles, or modifying listings) are enforced at the database layer.

---

## Authentication and Role-Based Access Control

- **Session Handling (`src/hooks/useAuth.tsx`):** Subscribes to auth state changes, restores persisted sessions, and resolves staff privileges by querying database roles rather than trusting client-editable metadata.
- **Route Protection (`src/components/admin/AdminGuard.tsx`):** Prevents unauthenticated or non-admin users from rendering staff views while relying on PostgreSQL RLS and serverless caller verification as the true security boundary.
- **Role Lifecycle:** Removing a team member revokes their role record in `user_roles` cleanly without destructively deleting historical audit references.

---

## External Services & Integrations

- **Supabase / Lovable Cloud:** Managed PostgreSQL database, email/password authentication, `property-images` object storage, and Deno edge function hosting.
- **Resend:** Server-side transactional email delivery for new customer enquiries (configured via server-side secrets only).
- **Draco Decoder & Google Fonts:** External CDN resources for compressed 3D geometry decoding and typography (`Inter`, `Playfair Display`, `Manrope`).
- **Outbound Communication Channels:** Direct WhatsApp, phone, email, and social links for client advisory outreach.

---

## Environment Variables and Configuration

Copy `.env.example` to `.env.local` for local development:

```env
VITE_SUPABASE_URL=https://your-dev-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-development-publishable-key
```

> **Security Note:** All `VITE_` variables are bundled into browser JavaScript. Never place service-role keys, email API tokens (`RESEND_API_KEY`), or database passwords in frontend environment files, and never connect a local checkout to the production database.

---

## Local Installation & Development

### Prerequisites
- Node.js 20+ (or Bun)
- npm or bun package manager

### Setup

```sh
git clone https://github.com/Ridharshan514/sobhapro.git
cd sobhapro
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:8080` in your browser.

> Because the production backend is private, public pages, layouts, and the 3D homepage render locally using placeholder configuration, while dynamic database features (listings, login, and form submissions) require connecting `.env.local` to your own isolated Supabase development project.

---

## Build and Lint

```sh
npm run build      # Generate production bundle in dist/
npm run preview    # Preview the production bundle locally
npm run lint       # Run ESLint across the codebase
```

No automated unit/E2E test runner is currently configured in this repository; adding an isolated test suite is listed under Future Improvements.

---

## Security Considerations

- **Repository Separation:** This portfolio repository was created as a clean, history-free export so internal commit history, platform workspace files, and production identifiers remain strictly private.
- **Least-Privilege Frontend:** The browser client uses only publishable configuration; all privileged operations (such as admin user creation and email dispatch) execute in isolated serverless functions.
- **Production Integrity:** Analytics tracking tags, search engine verification files, and live backend policies are stripped from this showcase copy so local runs cannot affect production telemetry or expose live infrastructure details.

---

## Development Context & Future Improvements

This application was built using an AI-assisted workflow (Lovable) combined with iterative React, TypeScript, 3D WebGL, and backend architecture engineering, and is actively published at https://www.sobhapro.com.

Planned engineering improvements for future iterations:
- Add unit and end-to-end tests (Vitest + Playwright) covering form validation, role guards, and property CRUD workflows.
- Resolve baseline ESLint warnings/strict-type rules across admin modules.
- Add a standalone mock-data mode so reviewers can interactively browse sample listings and preview the admin dashboard without provisioning a Supabase instance.

---

## License

**All Rights Reserved.** See [LICENSE](LICENSE) for details. This repository is published for portfolio inspection and technical review only; no general license to copy, redistribute, or commercially reuse the code or brand assets is granted.
