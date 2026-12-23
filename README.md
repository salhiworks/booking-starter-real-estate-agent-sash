# Real Estate Agent Booking Website: "Sash" Starter

A finished booking website for a real estate agent who works alone and wants the first conversation, not a listings page, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Odile Marsh Homes**, a fictional real estate agent in Savannah, Georgia (America/New_York, USD, en-US).

A website for one agent whose first step is a conversation. There is nothing for sale on it. The first screen is a tall olive window looking out of an old Savannah house, with five views and one brick red pane that books a meeting. Below it, a visitor says whether they are selling or buying, sees every meeting as a house whose width is its length, walks through a floor plan with the agent, and reads in plain words how the agent is paid.

- **First screen**: one large window. The headline, the photographs and Book are its panes. Press a pane and the bars slide to give it room, with one short remark about what is outside.
- **Selling or buying**: two halves of a sash. Pressing one slides it up over the other, with the questions the agent asks and the meeting to book.
- **The street**: every meeting is a drawn house, as wide as the meeting is long. It redraws itself from the services in your dashboard, and the front door opens under the pointer.
- **The walk**: press a room on the floor plan and a small figure walks there while the photograph comes up like a raised window. Each room has one thing the agent looks at.
- **Neighborhoods**: six names in very large type above a marsh, each with one honest thing to check.
- **How I'm paid**: the commission conversation in one large paragraph, with no numbers.
- **Book**: the desk, an empty chair and the real next free time.
- **Online booking**: One booking is one meeting with one agent, at the office or by video. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: meetings, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Warm plaster, dark olive timber and brick red, with a grey shutter green. Fahkwang in its lightest weights at very large sizes, with Work Sans for reading. Photographs of one modest wooden house in humid morning light, looking out of its own windows.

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

**Nothing is invented.** The page shows no listings, house prices, sales figures, awards, reviews or years of experience, and promises nothing about value or how long a sale takes. Real estate agents usually have to show their license and brokerage details and fair housing wording on their website: add the ones your state and your broker ask for.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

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
| Seller’s First Meeting | 60 min | 15 min | free |
| Pricing Conversation | 45 min | 15 min | free |
| Listing Photos Prep Call | 30 min | 0 min | free |
| Buyer’s First Meeting | 45 min | 15 min | free |
| First-Home Question Hour | 60 min | 15 min | free |

Hours: Monday 09:00–17:00 · Tuesday 09:00–17:00 · Wednesday 12:00–19:00 · Thursday 09:00–17:00 · Saturday 10:00–15:00. Times every 30 minutes, 3 hours' notice, up to 60 days ahead.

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
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5427
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
