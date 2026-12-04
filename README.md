# DJS Helios — Official Website

Official website for **DJS Helios**, the undergraduate **Solar Electric Vehicle Committee** of **Dwarkadas J. Sanghvi College of Engineering (DJSCE)**, Mumbai.

Built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

## Features & Routes

| Route | Purpose |
| --- | --- |
| `/` | Main showcase: real track & manufacturing video hero, complete `2026–27` squad story, horizontal car edition browser, SEVC 2027 vision, team metrics, sticky scroll achievement feed, curated gallery wall, 6 engineering divisions, current leadership, rotating sponsor ticker, and direct contact |
| `/about` | Long-form team chronicle (2015–2027), workshop fabrication reel, and SEVC 2027 roadmap |
| `/cars` | Competition vehicles across seasons (2016–17 through 2025–26 SEVC) |
| `/subsystems` | Six student engineering divisions: Chassis, SSB, Powertrain, Electronics, Autonomous, Marketing & PR |
| `/team` | Active `2026–27` leadership & junior members, faculty advisor, and year-wise past cohorts (`2016–17` to `2025–26`) |
| `/legacy-achievements` | Multi-photo season archive with interactive image switchers, scrutineering proof, and press clippings |
| `/gallery` | Season-filterable photography and track video wall (`2016–17` through `2026–27`) with accessible keyboard lightbox |
| `/partners` | Partnership tiers, sponsorship details (monetary & in-kind support), brochure download, and direct `djshelios@gmail.com` inquiry flow |
| `/contact` | Workshop address in Vile Parle (West), Mumbai and direct `djshelios@gmail.com` contact form |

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
2. No API keys are required—contact and partnership forms route directly to `djshelios@gmail.com`.
3. Leave Build Command (`next build`) and Output Directory (`.next`) as defaults and deploy.
