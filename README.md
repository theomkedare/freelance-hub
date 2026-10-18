# 💼 Freelance Hub — Connect. Book. Create.

A modern, production-grade freelance discovery and calendar-driven booking platform connecting clients with independent software developers, UI/UX designers, educators, photographers, and fitness trainers.

---

## 🌟 Key Features

### For Clients
- **Advanced Discovery**: Filter freelancers by keyword, category, specific skill, price range, and minimum rating.
- **Calendar Availability Engine**: Reserve real time slots calculated against freelancer working schedules with automatic collision prevention.
- **Booking Management**: Track pending requests, upcoming sessions, cancellations, and completed project history.
- **Verified Reviews**: Submit 1–5 star ratings and detailed reviews only for completed bookings.
- **Saved Favorites**: Bookmark preferred freelancers for rapid rebooking.

### For Freelancers
- **Service Package Builder**: Create, publish, edit, and price fixed-scope services with defined delivery turnarounds.
- **Interactive Calendar Schedule**: Configure weekly availability rules (Monday–Sunday) and custom slot timings.
- **Booking Request Queue**: Accept or reject incoming client requests with single-click actions.
- **Portfolio Showcase**: Upload and display client case studies and project links.
- **Earnings & Metrics**: Real-time overview of revenue, completed deliveries, and client ratings.

### For Administrators
- **Operations Dashboard**: System-level metrics, user distribution, active listings, and booking volume.
- **Account Moderation**: Search, inspect, activate, or suspend user accounts with full audit logging.
- **Content Moderation**: Investigate and resolve community reports regarding profiles, services, or reviews.
- **Immutable Audit Trail**: Chronological records of all administrative operations.

---

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict)
- **Styling**: Tailwind CSS & Modern Color Tokens
- **Icons**: Lucide React
- **ORM**: Prisma ORM
- **Database**: PostgreSQL (Supabase Hosted)
- **Auth**: Supabase Auth + Server-Side RBAC
- **Testing**: Vitest

---

## 🛠️ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (refer to .env.example)
cp .env.example .env

# 3. Generate Prisma client
npm run prisma:generate

# 4. Push schema to Supabase
npx prisma db push

# 5. Seed initial data
npm run prisma:seed

# 6. Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

For complete handover and Supabase instructions, see [`HANDOVER.md`](file:///C:/ReactDevBolteeee/Freelance%20hub/HANDOVER.md).
