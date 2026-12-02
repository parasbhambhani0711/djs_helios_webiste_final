# Repository Structure

This project uses the Next.js App Router with source files organized under `src/`.

```text
.
├── docs/                           # Project documentation
│   ├── AGENTS.md                   # Next.js agent rules
│   ├── CLAUDE.md                   # References AGENTS.md
│   ├── README.md                   # Project overview & quick start
│   ├── SETUP.md                    # Local setup, environment variables, and scripts
│   └── STRUCTURE.md                # Repository layout overview
├── public/                         # Static assets served from /
│   ├── departments/                # Department imagery
│   ├── gallery/                    # Gallery photos & videos
│   ├── hall-of-fame/               # Media & timeline assets
│   ├── socials/                    # Social media icons
│   ├── sponsors/                   # Sponsor logos & brochure PDF
│   └── helios-logo.jpg             # Brand logo
├── src/
│   ├── app/                        # Next.js App Router pages, layouts & API routes
│   │   ├── about/                  # About page
│   │   ├── api/
│   │   │   └── partnership-inquiry/route.ts  # Resend email endpoint
│   │   ├── cars/                   # Cars showcase page
│   │   ├── components/             # Shared UI & section components
│   │   ├── contact/                # Contact page
│   │   ├── legacy-achievements/    # Legacy & achievements page
│   │   ├── partners/               # Partners & sponsorship page
│   │   ├── team/                   # Team roster page
│   │   ├── globals.css             # Global styles & Tailwind v4 theme tokens
│   │   ├── layout.tsx              # Root layout (Navbar, Footer, fonts)
│   │   └── page.tsx                # Home page
│   └── data/                       # Typed static content & datasets
│       ├── carsData.ts
│       ├── heliosData.ts
│       └── teamData.ts
├── .env.example                    # Template for required environment variables
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json                   # Path alias @/* -> ./src/*
```
