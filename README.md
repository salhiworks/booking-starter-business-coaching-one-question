# Business Coaching Booking Website: "One Question" Starter

A finished booking website for an independent business coach who works by video, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Ines Calloway**, a fictional business coach in Lisbon who works online (Europe/Lisbon, EUR, en-GB).

A website that coaches before it sells. The first screen asks one uncomfortable question, as large as the screen allows, and offers two things: bring it to a session, or ask for another. Every heading after that is a question too, and the question a visitor picks is already in the booking note.

- **First screen**: one question from edge to edge on solid colour. A second button wipes it away for the next one, seven in all, with a hard black bar.
- **Book this one**: the button finishes its own sentence ("if the same email has been in your drafts since Monday") and carries the question into the booking note.
- **The prices**: three sessions with numerals as wide as a third of the page, and the free first call as one quiet line under them. Lengths and prices come from your dashboard.
- **Two clocks**: your time and the visitor's time, live, with your working hours on both. Visitors can choose another city.
- **What if**: two enormous words that stay on screen while eight doubts and their answers go past.
- **The booking window**: the chosen question stands beside the calendar, very large, on your colour.
- **The letter**: a short, plain letter that starts on the empty wall of a photograph as wide as the page.
- **Online booking**: One booking is one video session with the coach, for one client (a co-founder may join the same call). A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: sessions, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Three flat fields: persimmon, white and off-black. Hedvig Letters Serif for everything that is said and Hedvig Letters Sans for everything practical, in one weight each, so size does the work. Four photographs from one sunlit Lisbon apartment, each with a single persimmon-coloured thing in it.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page claims no results, no income figures, no client numbers, no reviews, no certificates and no named method. If you hold a coaching qualification or belong to a professional body, add it in your own words, and only what you can show.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (EUR, en-GB here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Call | 20 min | 10 min | free |
| One Question, One Hour | 60 min | 30 min | €140 |
| Ninety Minutes, One Decision | 90 min | 30 min | €195 |
| Follow-up Half-Hour | 30 min | 15 min | €75 |

Hours: Monday 10:00–18:00 · Tuesday 10:00–18:00 · Wednesday 13:00–21:00 · Thursday 10:00–18:00 · Friday 10:00–15:00 · Saturday 10:00–13:00. Times every 30 minutes, 12 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5428
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
