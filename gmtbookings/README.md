# GMTBOOKINGS — Full-Stack Celebrity Booking Platform

A premium, production-ready celebrity booking platform built with **Next.js 14**, **Supabase**, **TailwindCSS**, and **Framer Motion**.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Storage | Supabase Storage (image uploads) |
| Styling | TailwindCSS + custom design system |
| Forms | React Hook Form + Zod validation |
| Notifications | React Hot Toast |
| Language | TypeScript |

---

## Project Structure

```
gmtbookings/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Homepage (hero, about, services, celebrities, contact)
│   │   ├── layout.tsx                  # Root layout with fonts + Toaster
│   │   ├── globals.css                 # Global styles + Tailwind layers
│   │   ├── auth/
│   │   │   ├── login/page.tsx          # Sign in page
│   │   │   └── register/page.tsx       # Register page
│   │   ├── celebrities/
│   │   │   ├── page.tsx                # All celebrities listing
│   │   │   └── [slug]/
│   │   │       ├── page.tsx            # Celebrity profile page
│   │   │       └── BookNowButton.tsx   # Client booking trigger
│   │   └── admin/
│   │       ├── layout.tsx              # Admin sidebar layout (role-protected)
│   │       ├── page.tsx                # Dashboard with stats + recent bookings
│   │       ├── celebrities/
│   │       │   ├── page.tsx            # Server page (fetches data)
│   │       │   └── CelebritiesManager.tsx  # Full CRUD + image upload
│   │       ├── users/page.tsx          # All registered users
│   │       ├── bookings/
│   │       │   ├── page.tsx            # Server page
│   │       │   └── BookingsManager.tsx # Approve/reject bookings
│   │       └── enquiries/page.tsx      # Contact form submissions
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx              # Sticky nav with auth state
│   │   │   └── Footer.tsx              # Footer with newsletter
│   │   ├── celebrity/
│   │   │   ├── CelebrityCard.tsx       # Card with image + book button
│   │   │   └── CelebrityGrid.tsx       # Grid with category filter
│   │   ├── booking/
│   │   │   └── BookingModal.tsx        # Full booking request modal
│   │   └── ui/
│   │       ├── ContactForm.tsx         # Contact enquiry form
│   │       ├── ImageUpload.tsx         # Drag-and-drop image uploader
│   │       └── StatusBadge.tsx         # Colored status pill
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts               # Browser Supabase client
│   │   │   └── server.ts               # Server + admin Supabase clients
│   │   ├── upload.ts                   # Image upload + compression helpers
│   │   └── utils.ts                    # cn(), formatDate(), constants
│   ├── types/index.ts                  # All TypeScript interfaces
│   └── middleware.ts                   # Route protection (admin + booking)
├── supabase/
│   └── migrations/
│       └── 001_schema.sql              # Full DB schema + RLS + seed data
├── .env.local.example                  # Environment variable template
├── next.config.mjs
├── tailwind.config.js
└── tsconfig.json
```

---

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/gmtbookings.git
cd gmtbookings
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In the Supabase Dashboard, open **SQL Editor**
3. Paste and run the entire contents of `supabase/migrations/001_schema.sql`
4. This creates all tables, RLS policies, storage buckets, and seeds sample celebrities

### 3. Configure Environment Variables

```bash
cp .env.local.example .env.local
```

Then fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Find these in: **Supabase Dashboard → Settings → API**

### 4. Create Your Admin Account

1. Start the dev server: `npm run dev`
2. Go to `http://localhost:3000/auth/register` and create your account
3. In Supabase Dashboard → **Table Editor → profiles**
4. Find your row and change `role` from `user` to `admin`
5. Now visit `http://localhost:3000/admin`

### 5. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## Key Features

### Public Site
- **Hero** with animated background grid and stats
- **Celebrity Gallery** with category filtering (Actor, Musician, Athlete, etc.)
- **Celebrity Profile Pages** with booking widget (SSG with dynamic slug routes)
- **Services** section with hover animations
- **VIP Features**, **Testimonials**, **CTA**, and **Contact** sections
- **SEO-optimized** with Next.js metadata API

### Authentication
- Full **Supabase Auth** (email/password)
- Register with name, email, phone, password
- Session persisted via cookies (SSR-compatible)
- Auto-creates `profiles` row on signup via database trigger
- Route protection via Next.js middleware

### Booking System
- Guests prompted to sign in before booking
- Booking modal with date, event type, location, budget, notes
- All bookings saved to Supabase with `pending` status
- Users can view their own bookings only (Row Level Security)

### Admin Panel (`/admin`)
- **Dashboard** — live stats: celebrities, users, bookings, pending, enquiries
- **Celebrities** — full CRUD with drag-and-drop image upload, featured toggle, status management
- **Users** — view all registered users
- **Bookings** — filter by status, one-click approve/reject
- **Enquiries** — view all contact form submissions
- Role-protected via middleware + RLS (admin role required)

### Image Uploads
- Drag-and-drop or click-to-upload
- Client-side image compression before upload (configurable max width + quality)
- Stored in Supabase Storage (`celebrity-images` bucket, public CDN)
- `next/image` optimization with remote pattern config

---

## Database Schema

### Tables
| Table | Description |
|-------|-------------|
| `profiles` | Extends `auth.users` — name, phone, role |
| `celebrities` | Full celebrity profiles with slug, category, services, image |
| `bookings` | Booking requests linking users to celebrities |
| `enquiries` | Contact form submissions |

### Row Level Security
- Users can only read/write their own data
- Admins have full access to all tables
- Active celebrities are publicly readable
- Enquiries are publicly insertable (anyone can contact)

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Add your environment variables in **Vercel Dashboard → Settings → Environment Variables**.

### Environment Variables for Production

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=https://gmtbookings.com
```

---

## Customization Guide

### Changing the Brand
- Update logo text in `Navbar.tsx` and `Footer.tsx`
- Change colors in `tailwind.config.js` (gold: `#C9A84C`) and `globals.css`
- Update metadata in `app/layout.tsx`

### Adding Celebrity Categories
Edit `CELEBRITY_CATEGORIES` in `src/lib/utils.ts` and update the DB `check` constraint in `001_schema.sql`.

### Email Notifications (Optional)
Install [Resend](https://resend.com) or [SendGrid](https://sendgrid.com) and add a server action in the booking flow:

```bash
npm install resend
```

Then call it from `BookingModal.tsx` after successful insert.

### Payments (Optional)
Integrate [Stripe](https://stripe.com) for booking deposits:

```bash
npm install stripe @stripe/stripe-js
```

---

## License

MIT — free to use and modify for commercial projects.

---

Built with ❤️ for GMTBOOKINGS · gmtbookings.com
