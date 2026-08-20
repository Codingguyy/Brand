# Offcourse

> Never know where you are.

A single-page concept site for **Offcourse**, a fictional navigation brand
built by reimagining Google Maps as its total opposite: instead of getting
you there faster, it's engineered to get you lost — on purpose, every time.

The flagship product, **the Wander Compass**, deliberately reroutes you away
from the efficient path, drops your location on a timer, and keeps a brass
needle spinning even when the battery dies. The whole page is styled like a
field-instrument catalog — ticket-stub feature cards, an ETA readout that
never resolves, and a wandering dotted route pinned "YOU" on one end and "?"
on the other.

This is a design/dev exercise. Offcourse is not a real product and isn't
affiliated with Google, Apple, or Waze — see the footer disclaimer.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4
- Self-hosted variable fonts via `@fontsource` (Fraunces, IBM Plex Sans, IBM
  Plex Mono) — no external font requests at runtime
- Fully static, no backend

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Project structure

```
app/
  layout.tsx      Root layout, fonts, metadata
  page.tsx         Assembles the single landing page
  globals.css      Design tokens (color/type) + a few visual utilities
components/
  Nav.tsx          Sticky nav
  Hero.tsx         Headline + wandering-route SVG + readout ticket
  Problem.tsx       Industry stats vs. Offcourse's inverted stats
  Product.tsx      Wander Compass showcase + feature tickets
  HowItWorks.tsx   3-step sequence
  Reviews.tsx      Postcard-style testimonials
  Comparison.tsx   Offcourse vs. everyone else
  CTA.tsx          Final buy section
  Footer.tsx
  CompassMark.tsx  Logo / decorative compass SVG
```

## Deploying

### Vercel (recommended)

1. Push this repo to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and
   click **Deploy** — no configuration needed, Vercel detects Next.js
   automatically.

### Pushing to GitHub

From this project folder:

```bash
git init
git add .
git commit -m "Offcourse: a Google Maps landing page, reimagined"
git branch -M main
git remote add origin https://github.com/<your-username>/offcourse.git
git push -u origin main
```

Create the empty repo on GitHub first (or use `gh repo create offcourse
--public --source=. --push` if you have the GitHub CLI installed).
