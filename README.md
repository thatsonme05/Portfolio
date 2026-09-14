# Mahdi Studio — Portfolio

Portfolio website for Maulidin Mahdi (Mahdi Studio). Built with Next.js
(App Router), Three.js / React Three Fiber, and Tailwind CSS.

- `/` — a 3D loading intro: the studio name assembles out of scattered
  letters in WebGL, then hands off to the main site.
- `/main` — the portfolio itself: hero, about, skills, selected
  projects (with an interactive screenshot gallery per project),
  experience & education, and contact.

## Running locally

You'll need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build and run a production build locally (closer to what Vercel runs):

```bash
npm run build
npm run start
```

## Deploying to Vercel

**Option A — GitHub + Vercel dashboard (recommended)**

1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com/new and import that repository.
3. Vercel auto-detects Next.js — leave the default build settings and
   click **Deploy**.
4. Every future push to the main branch redeploys automatically.

**Option B — Vercel CLI**

```bash
npm install -g vercel
vercel login
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

No environment variables are required — this site has no backend or
database, so it deploys as-is.

## Editing content

Everything you're likely to want to change lives in one file:

- `data/portfolio.ts` — name, brand, bio, contact details, skills list,
  and the four projects (title, description, category tag, image
  paths).

Project screenshots live in `public/projects/`. To add or swap a
screenshot, drop the image in that folder and reference it by path in
`data/portfolio.ts`.

## Changing the brand name

The site currently shows **"Mahdi Studio"** as the brand:

- `data/portfolio.ts` → `profile.brand`
- `components/scene/constants.ts` → `INTRO_LINES` (the letters that
  fly together in the 3D intro — any two short words work well)
- `components/IntroExperience.tsx` → the subtitle text under the
  animated name

## Notes on the 3D intro

- It respects `prefers-reduced-motion`: if a visitor's system has
  reduced motion enabled, they're sent straight to `/main`.
- There's a "Skip" button and the whole thing auto-advances in a few
  seconds either way, so it never blocks access to the site.
- Fonts are self-hosted via `@fontsource` (no calls to Google Fonts at
  build or run time), and the letter shapes are drawn to a canvas
  texture at runtime rather than shipping a 3D font file — keeps the
  bundle small and the build reliable.
