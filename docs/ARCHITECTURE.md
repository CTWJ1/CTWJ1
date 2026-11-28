# Baby Bump GO: code structure plan

## 1. Layers

Each layer only talks to the one below it.

```
┌──────────────────────────────────────────────┐
│ Screens (pages)       what the user sees     │  features/*/XxxPage.tsx
├──────────────────────────────────────────────┤
│ Feature components    pieces of a screen     │  features/*/components/
├──────────────────────────────────────────────┤
│ Hooks                 state + actions        │  features/*/useXxx.ts
├──────────────────────────────────────────────┤
│ Repository interface  save / load / delete   │  lib/data/repository.ts
├───────────────────────┬──────────────────────┤
│ localRepo (today)     │ supabaseRepo (later) │
│ on-device storage     │ accounts + sync      │
└───────────────────────┴──────────────────────┘
```

Rule: screens never touch `localStorage` or Supabase directly. Switching storage means changing one line, not every screen.

## 2. Target folder structure

Grouped by feature, so everything about one thing lives in one folder.

```
src/
├── app/
│   ├── App.tsx              routes
│   ├── providers.tsx        data provider + router (picks the repository)
│   └── routes.ts            path constants
├── components/
│   ├── ui/                  Button, Card, Input, Slider, Sheet, Toast
│   └── layout/              AppShell, Header, BottomNav, Disclaimer
├── features/
│   ├── today/               home dashboard
│   ├── checkin/             MoodPicker, StressSlider, useCheckIns
│   ├── journal/             JournalEditor, prompts.ts, useJournal
│   ├── feeding/             FeedTimer, FeedList, useFeedTimer, useFeedings
│   ├── breathe/             BreathCircle, patterns.ts
│   ├── timeline/            WeekChart, buildTimeline.ts
│   ├── support/             resources.ts (by country)
│   ├── settings/            profile, export, delete account
│   ├── auth/                (phase 2) sign in, sign up
│   ├── reminders/           (phase 3) notification settings
│   ├── library/             (phase 4) meditations, sleep sounds
│   └── pregnancy/           (phase 5) weekly bump journal
├── lib/
│   ├── data/
│   │   ├── repository.ts    interface every storage backend implements
│   │   ├── DataProvider.tsx loads data once, useCollection() hook
│   │   ├── localRepo.ts     on-device version
│   │   └── supabaseRepo.ts  (phase 2) cloud version
│   ├── types.ts             shared data models
│   ├── format.ts            dates, times, baby age
│   └── supabase.ts          client setup
└── main.tsx

supabase/migrations/         (phase 2) database tables + security rules (SQL)
```

Unit tests (Vitest) sit next to the file they test, e.g. `patterns.ts` → `patterns.test.ts`.
Run them with `npm test`.

```
```

### Inside one feature folder (example: feeding)

```
features/feeding/
├── FeedingPage.tsx          the screen
├── components/
│   ├── FeedTimer.tsx
│   ├── FeedTypePicker.tsx
│   ├── ManualFeedForm.tsx
│   └── FeedList.tsx
├── useFeedings.ts           list / add / delete via the repository
├── useFeedTimer.ts          running timer that survives app close
├── feedingTypes.ts          labels + duration helpers
└── feedingTypes.test.ts
```

## 3. Data model

| Table | Columns |
|---|---|
| `profiles` | `id` (= user id), `name`, `baby_name`, `baby_birth_date`, `due_date`, `stage` (`pregnant` / `postpartum`), `country`, `created_at` |
| `check_ins` | `id`, `user_id`, `created_at`, `mood` (1–5), `stress` (0–10), `sleep_hours`, `note` |
| `journal_entries` | `id`, `user_id`, `created_at`, `updated_at`, `prompt`, `body` |
| `feedings` | `id`, `user_id`, `started_at`, `duration_min`, `type`, `amount_ml`, `note` |
| `reminders` (later) | `id`, `user_id`, `kind`, `time_of_day`, `enabled` |

Every table gets a security rule so people only read and write their own rows:
`user_id = auth.uid()`. Deleting an account deletes all of the person's rows.

## 4. Screens and routes

| Route | Screen | Uses |
|---|---|---|
| `/` | Today | check-ins, feedings, journal, profile |
| `/check-in` | Check-in | check-ins |
| `/journal` | Journal | journal |
| `/feeding` | Feeding log | feedings |
| `/breathe` | Breathe | nothing saved |
| `/timeline` | Timeline | check-ins, journal, feedings |
| `/support` | Get support | support resources |
| `/settings` | Settings | profile, export, delete |
| `/sign-in` (phase 2) | Sign in | auth |
| `/library` (phase 4) | Meditations | content |

## 5. Build phases

| Phase | Goal | Main code changes |
|---|---|---|
| **1. MVP** ✅ | Core tracking on one device | Done |
| **1.5 Restructure** ✅ | Move to the feature folders above | Done: `features/*`, `components/ui`, repository interface, unit tests |
| **2. Accounts** | Sign-in and sync across devices | `features/auth`, `supabaseRepo.ts`, `supabase/migrations`, a one-time import of on-device data |
| **3. Reminders** | Gentle check-in nudges | Installable app (PWA), `features/reminders` |
| **4. Calm library** | Audio meditations, sleep sounds | `features/library`, audio files in Supabase Storage |
| **5. Pregnancy mode** | Bump journal before birth | `stage` on profile, `features/pregnancy`, switches to newborn mode at birth |

## 6. Adding a new feature (recipe)

1. Add the data shape to `lib/types.ts` (and to `AppData` if it's stored).
2. Add a collection to `Repository` and implement it in `localRepo.ts`.
3. Create `features/<name>/` with `use<Name>.ts` (wraps `useCollection`), `<Name>Page.tsx`, and `components/`.
4. Add the route to `app/routes.ts` and `app/App.tsx`.
5. Put pure logic in its own file and test it next to that file.

## 7. Ground rules

- **Privacy first:** private by default, export and delete always available, no analytics on journal text.
- **No medical claims:** no screen interprets moods or tells anyone how to feed. Support content is reviewed by a professional.
- **Mobile first:** big tap targets, usable one-handed and half-asleep.
- **One source of truth:** shared types live in `lib/types.ts`, and data access goes through the repository only.
