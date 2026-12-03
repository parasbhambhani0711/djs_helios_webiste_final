# DJS Helios — Official Website

Official web application for **DJS Helios**, the student-run **Solar Electric Vehicle Committee** of **Dwarkadas J. Sanghvi College of Engineering**, Mumbai.

## Tech Stack

- **Framework:** Next.js App Router (`next@16`), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Motion & Icons:** Framer Motion (`reducedMotion="user"`), Lucide React
- **Email Delivery:** Resend via hardened `/api/partnership-inquiry` endpoint

## Project Structure

```text
├── public/
│   ├── departments/        # Real subsystem workshop photography
│   ├── gallery/            # Track testing videos and season photos
│   ├── hall-of-fame/       # Competition timeline & press clippings
│   └── sponsors/           # Sponsor logos & sponsorship brochure PDF
├── src/
│   ├── data/
│   │   ├── helios.ts       # Shared committee, division, edition, partner, and roster data
│   │   └── gallery.ts      # Year-wise media archive (2017–18 through 2026–27)
│   └── app/
│       ├── api/partnership-inquiry/route.ts
│       ├── components/     # Hero, StickyNav, Footer, SubpageHeader, ScrollProgress
│       ├── about/
│       ├── cars/           # Solar vehicle editions by competition season
│       ├── contact/
│       ├── gallery/        # Interactive year-wise gallery with accessible lightbox
│       ├── legacy-achievements/
│       ├── partners/
│       ├── subsystems/     # Six engineering divisions
│       ├── team/           # Current squad & past cohorts
│       └── page.tsx        # Main landing page
└── next.config.ts          # Security headers (X-Frame-Options, nosniff, HSTS, Referrer-Policy)
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables by copying `.env.example` to `.env.local` (never commit `.env.local`):
   - `RESEND_API_KEY` — Required for submitting messages through `/api/partnership-inquiry`
   - `CONTACT_RECIPIENT_EMAIL` — Optional override for inquiry recipient email
3. Start development or production verification:
   ```bash
   npm run dev
   npm run lint
   npm run build
   ```
