# 🚀 Freelance Hub — Handover & Supabase Setup Guide

Tagline: **Connect. Book. Create.**  
Platform: **Production-Ready Freelancer Discovery & Booking System**

---

## 📋 Executive Overview

This application has been developed to connect clients with independent professionals across Web Development, UI/UX Design, Education, Photography, Video Editing, and Fitness Coaching. 

The architecture is built on **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Prisma ORM**, backed by **Supabase PostgreSQL** and **Supabase Authentication**.

---

## 🛠️ Step-by-Step Handover Setup (For Recipient)

Follow these straightforward steps to connect your own Supabase project and run the platform:

### 1. Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com) and log in or create a free account.
2. Click **New Project**, select your preferred region, and choose a strong database password (save this password).

---

### 2. Configure Storage Buckets (In Supabase Dashboard)
1. In your Supabase Dashboard, navigate to **Storage** on the left menu.
2. Click **New Bucket**:
   - Bucket name: `avatars`
   - Set to **Public bucket** (so profile pictures can be viewed publicly)
3. Click **New Bucket** again:
   - Bucket name: `portfolios`
   - Set to **Public bucket** (for case study and deliverable screenshots)

---

### 3. Retrieve Supabase Keys & Connection Strings
Navigate to **Project Settings** in your Supabase dashboard:

1. Under **API** tab:
   - Copy **Project URL** (`https://<project-ref>.supabase.co`)
   - Copy **Project API keys -> anon (public)**
   - Copy **Project API keys -> service_role (secret)** (keep safe!)
2. Under **Database** tab -> **Connection string**:
   - Choose **Transaction pooler** (Port `6543`) for `DATABASE_URL`
   - Choose **Session pooler** (Port `5432`) for `DIRECT_URL`

---

### 4. Create Local `.env` File
In the project root directory, copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill in your actual values:

```env
NEXT_PUBLIC_SUPABASE_URL="https://[YOUR-PROJECT-REF].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="[YOUR-ANON-KEY]"
SUPABASE_SERVICE_ROLE_KEY="[YOUR-SERVICE-ROLE-KEY]"

DATABASE_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[YOUR-PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Freelance Hub"
```

---

### 5. Apply Database Migrations and Seed
Push the Prisma schema to Supabase and seed realistic initial categories, skills, and demo professionals:

```bash
# 1. Generate client
npm run prisma:generate

# 2. Push schema to Supabase database
npx prisma db push

# 3. Seed initial categories, skills, demo clients, and freelancers
npm run prisma:seed
```

---

### 6. Run the Application

```bash
# Start Next.js local development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚡ Instant One-Click Demo Mode (No Credentials Required)

For fast evaluation and live presentation without typing passwords, Freelance Hub includes a built-in **Demo Switcher** in the navigation bar and on the login page:

1. **Client Demo**: Logs in as *Alex Morgan* (`alex.client@example.com`) to browse freelancers, book slots, view bookings, and submit reviews.
2. **Freelancer Demo**: Logs in as *Elena Rostova* (`elena.dev@example.com`) to manage incoming booking requests, accept/reject slots, edit services, and update working hours.
3. **Administrator Demo**: Logs in as *Platform Administrator* (`admin@freelancehub.local`) to access `/admin`, suspend/reactivate users, moderate reported content, and inspect audit logs.

---

## 🔒 Security Architecture

- **Role-Based Access Control**: Server-side guards (`requireRole(['CLIENT' | 'FREELANCER' | 'ADMIN'])`) enforce permissions on all protected routes and actions.
- **Admin Isolation**: Public registration rejects the `ADMIN` role.
- **Concurrency & Overlap Guards**: Server actions reject overlapping bookings on the same freelancer schedule.
- **Authentic Reviews**: Reviews can only be submitted for completed bookings; duplicate reviews are prevented by unique database constraints.
- **Secret Protection**: `SUPABASE_SERVICE_ROLE_KEY` is strictly confined to server-side code and never exposed in browser bundles or Git.

---

## 🧪 Automated Testing

Run the test suite with Vitest:

```bash
npm test
```
