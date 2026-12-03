# DJS Helios — Official Website

Official website for **DJS Helios**, the undergraduate **Solar Electric Vehicle Committee** of **Dwarkadas J. Sanghvi College of Engineering (DJSCE)**, Mumbai.

Built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, and Resend.

## Features & Routes

| Route | Purpose |
| --- | --- |
| `/` | Main showcase: solar vehicle video hero, staggered team story, horizontal car edition browser, SEVC 2027 vision, animated team metrics, sticky scroll achievement feed, curated gallery wall, 6 engineering divisions, current leadership, rotating sponsor ticker, and direct contact |
| `/about` | Long-form team chronicle (2015–2027), workshop fabrication reel, and SEVC 2027 roadmap |
| `/cars` | Competition vehicles across seasons (2017 through 2025–26 SEVC) |
| `/subsystems` | Six student engineering divisions: Chassis, SSB, Powertrain, Electronics, Autonomous, Marketing & PR |
| `/team` | Active 2025–26 leadership roster, faculty advisor, and archival previous cohorts (2022–25) |
| `/legacy-achievements` | Multi-photo season archive with interactive image switchers, scrutineering proof, and press clippings |
| `/gallery` | Season-filterable photography and track video wall (`2017–18` to `2026–27`) with accessible keyboard lightbox |
| `/partners` | Partnership tiers, sponsorship brochure download (`/sponsors/djs-helios-brochure.pdf`), and inquiry flow |
| `/contact` | Workshop address in Vile Parle (West), Mumbai and direct sponsorship/media contact form |
| `/api/partnership-inquiry` | Rate-limited POST endpoint sending validated inquiries via Resend |

## Repository Structure

```text
├── .env.example                    # Environment variable template (no real secrets committed)
├── next.config.ts                  # Security headers (HSTS, X-Frame-Options, nosniff, Permissions-Policy)
├── package.json
├── public/
│   ├── archive/                    # Verified competition vehicle & chassis photographs
│   ├── departments/                # Department imagery (Electronics PCB, Autonomous vision lab, Marketing PR)
│   ├── gallery/                    # Track testing videos and season award stills
│   ├── hall-of-fame/               # Season timelines and national media press clippings
│   └── sponsors/                   # Partner logos & official sponsorship brochure PDF
└── src/
    ├── data/
    │   ├── helios.ts               # Core team data, editions, divisions, roster, partners, stats
    │   └── gallery.ts              # Season-indexed gallery media archive
    └── app/
        ├── api/partnership-inquiry/route.ts
        ├── components/             # Hero, StickyNav, Footer, SubpageHeader, CountUpStat, etc.
        ├── about/
        ├── cars/
        ├── contact/
        ├── gallery/
        ├── legacy-achievements/
        ├── partners/
        ├── subsystems/
        ├── team/
        ├── globals.css
        ├── layout.tsx
        ├── not-found.tsx
        └── page.tsx
```

## Environment Variables

Copy `.env.example` to `.env.local` for local development. **Never commit `.env.local` or API keys.**

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Optional locally; required in production for form email delivery | Resend API key used by `POST /api/partnership-inquiry` |
| `CONTACT_RECIPIENT_EMAIL` | Optional | Override recipient email (defaults to team address if omitted or configured on server) |

## Local Development & Verification

```bash
npm install
npm run dev       # Start local dev server
npx tsc --noEmit  # Type-check TypeScript
npm run lint      # ESLint check
npm run build     # Production build verification
```

## Deploying to Vercel

1. Connect the GitHub repository (`main` branch) to a Vercel project using the **Next.js** framework preset.
2. Under **Project Settings -> Environment Variables**, add:
   - `RESEND_API_KEY`
   - `CONTACT_RECIPIENT_EMAIL` *(optional)*
3. Leave Build Command (`next build`) and Output Directory (`.next`) as defaults and deploy.
4. Security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, `Referrer-Policy`, `Permissions-Policy`) and disabled `X-Powered-By` are applied automatically from `next.config.ts`.
