# Baby Bump GO

A calm, supportive postpartum wellness app for mothers and their newborns: part mood tracker, part journal, part breathing space.

> Baby Bump GO is for support and personal tracking. It does not diagnose, interpret symptoms, or give medical or feeding advice.

## Features (MVP)

| Screen | What it does |
|---|---|
| **Today** | Greeting, today's check-in, last feed, quick links |
| **Check-in** | Mood (5 levels), stress 0–10, optional sleep hours and note. Gently links to support on low-mood days |
| **Journal** | Private entries with optional rotating prompts you can skip |
| **Feeding** | Live timer or manual entry (breast L/R, bottle, pumping, solids), grouped by day |
| **Breathe** | Guided breathing (4-6 calm, 4-4-4-4 box) with an animated circle |
| **Timeline** | 7-day mood/stress chart and everything you've logged, by day |
| **Support** | Emergency guidance and US helplines (988, 1-833-TLC-MAMA, PSI) |
| **Settings** | Optional names and baby's birth date, export data as JSON, delete all data |

## Stack

React 18 + TypeScript + Vite + Tailwind CSS (the same base stack Lovable generates).

Data is stored **only on the device** (`localStorage`) through one module, `src/lib/store.tsx`. Every screen goes through `useStore()`, so moving to Supabase later only means changing that file.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Project structure

```
src/
  lib/types.ts        data models (CheckIn, JournalEntry, Feeding)
  lib/store.tsx       storage + actions (swap for Supabase here)
  lib/format.ts       date/time helpers
  components/         Layout (header + bottom nav), Disclaimer
  pages/              Home, CheckIn, Journal, Feeding, Breathe, Timeline, Support, Settings
```

## Roadmap

1. **Accounts + sync**: Supabase Auth plus tables `check_ins`, `journal_entries`, `feedings`, with row-level security (`user_id = auth.uid()`)
2. **Reminders**: optional gentle check-in nudges (PWA notifications)
3. **Content library**: short audio meditations and sleep sounds (the "Calm" side)
4. **Pregnancy mode**: weekly bump journal before birth, with a transition into newborn mode
5. **Localized crisis resources**, reviewed by qualified professionals before launch
