# Trip Bento

A production-ready Japan 2026 family trip planning app built with Next.js 14, TypeScript, and Tailwind CSS.

**Trip:** Tokyo → Osaka → Hiroshima (day trip) → Kyoto → Tokyo  
**Dates:** June 11–24, 2026  
**Travelers:** 5 family members

---

## Features

- **Dashboard** — Hero card with countdown, city stay cards, urgent booking alerts, quick navigation
- **Stays** — Hotel shortlists per city with neighborhood comparison (pros/cons)
- **Places** — 30+ saved places with filtering by city, category, and status
- **Itinerary** — Full 14-day day-by-day plan with morning/afternoon/evening sections
- **Bookings** — Booking tracker grouped by urgency with booking links
- **Transport** — Shinkansen timeline, JR Pass guide, interactive prep checklist
- **Food** — Restaurant/food spot list with city/meal/status filters
- **Notes** — Tabbed notes hub with flights, packing, etiquette, emergency info, and interactive pre-trip checklist

---

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **shadcn/ui** components (manually written, no CLI)
- **Radix UI** primitives
- **lucide-react** icons
- **Supabase** (@supabase/supabase-js, @supabase/ssr)

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Fill in your Supabase credentials (optional — the app runs on static seed data without Supabase):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it will redirect to `/dashboard`.

---

## Supabase Setup (Optional)

The app currently uses static seed data from `data/seed.ts` and works without a database.

To connect a real Supabase database:

1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema: `supabase/schema.sql`
3. Add your Supabase URL and anon key to `.env.local`
4. Run the seed script:
   ```bash
   npx tsx scripts/seed.ts
   ```

---

## Project Structure

```
trip-bento/
├── app/                    # Next.js App Router pages
│   ├── dashboard/          # Main dashboard
│   ├── stays/              # Hotel planning per city
│   ├── places/             # Master places list with filtering
│   ├── itinerary/          # 14-day day-by-day plan
│   ├── bookings/           # Booking tracker
│   ├── transport/          # Shinkansen & transport planning
│   ├── food/               # Restaurant planning
│   └── notes/              # Notes, tips, and checklists
├── components/
│   ├── ui/                 # shadcn/ui base components
│   ├── AppShell.tsx        # Main layout with sidebar + mobile nav
│   ├── Sidebar.tsx         # Desktop navigation sidebar
│   ├── BookingCard.tsx     # Booking item card
│   ├── PlaceCard.tsx       # Place/activity card
│   ├── HotelCard.tsx       # Hotel option card
│   ├── TransportCard.tsx   # Transport leg card
│   ├── DayPlanCard.tsx     # Day plan card
│   ├── FilterBar.tsx       # Horizontal filter pills
│   └── EmptyState.tsx      # Empty state component
├── data/
│   └── seed.ts             # All trip data as TypeScript constants
├── lib/
│   ├── supabase/           # Supabase client helpers
│   └── utils.ts            # cn() and date utilities
├── types/
│   └── index.ts            # Full TypeScript type definitions
├── scripts/
│   └── seed.ts             # Database seed script
└── supabase/
    └── schema.sql          # Full database schema with RLS
```

---

## Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/dashboard` | Trip overview, countdown, urgent bookings |
| Stays | `/stays` | City hotel shortlists + neighborhood comparison |
| Places | `/places` | Filterable list of 30 places to visit |
| Itinerary | `/itinerary` | Day-by-day 14-day plan |
| Bookings | `/bookings` | Booking tracker grouped by urgency |
| Transport | `/transport` | Shinkansen legs + JR Pass guide + checklist |
| Food | `/food` | Restaurant list with meal/city filters |
| Notes | `/notes` | Tips, packing list, etiquette, pre-trip checklist |
