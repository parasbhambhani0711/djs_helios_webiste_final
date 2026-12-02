# Setup & Running Locally

## Prerequisites

- **Node.js** 18+ (recommended: LTS)
- **npm** (included with Node.js)

## 1. Install Dependencies

```bash
npm install
```

## 2. Environment Variables

Copy `.env.example` to `.env.local` and configure your keys locally (never commit `.env.local` or real API keys):

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | For contact/partnership emails | Resend API key used by `src/app/api/partnership-inquiry/route.ts` |

> Note: The site runs locally without `RESEND_API_KEY`, though submitting the partnership inquiry form will return a `500` server configuration error until a key is set in `.env.local`.

## 3. Available Scripts

- `npm run dev` — Start the Next.js development server at [http://localhost:3000](http://localhost:3000)
- `npm run build` — Build the application for production
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint across the repository
