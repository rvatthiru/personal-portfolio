# Thirunarayanan Raman: portfolio

Live: https://personal-portfolio-eight-mocha-95.vercel.app

A one-page portfolio for a Senior Associate Data Analyst at Vibrant America. It leads with the Vibrant America work, then earlier roles, projects, skills and a contact form.

## Stack

- Next.js 15 (App Router), React 18, TypeScript
- Tailwind CSS 3 (`tailwind.config.ts`, `app/globals.css`)
- Framer Motion for the hero entrance, tab changes and chart draw-ins (reduced motion honored)
- Lucide icons, EmailJS for the contact form
- Playwright for end-to-end tests

## Run it

```bash
npm ci
npm run dev          # http://localhost:3000
npm run typecheck
npx eslint .
npm run build
npm run test:e2e     # run `npm run build` first; it starts `next start` on port 3200
```

`npx playwright install chromium` once before the first test run.

## Where things live

| Path | What it is |
| --- | --- |
| `data/story.ts` | **All copy, numbers and links.** Edit this to change the content. |
| `lib/accent.ts`, `components/ui/EvidenceFlag.tsx` | Evidence flags (Measured, Tracked, Live, Scenario…) shown after every number |
| `components/Hero.tsx` | Name, pitch, actions and the headline-number result sheet |
| `components/VibrantAmerica.tsx` | Current role and the tabbed "What I built" explorer |
| `components/vibrant/Visuals.tsx` | The chart drawn for each Vibrant America scene |
| `components/Experience.tsx`, `Projects.tsx`, `Skills.tsx`, `Contact.tsx` | The remaining sections |
| `tests/site.spec.ts` | Clicks every nav link, tab, key, link and form state at 1440, 768 and 390 px |
| `app/opengraph-image.tsx`, `app/icon.tsx` | Generated social image and favicon |

## Content rules

The content follows the honesty rules in the job-hunt workspace (`CLAUDE.md` there):

- Real titles only. Vibrant America is "Senior Associate Data Analyst" with a focus line.
- Only canonical numbers. Tracked revenue is never called incremental, restored visibility is never called new revenue, and scenarios are flagged as scenarios.
- No internal data: no patient, clinic or customer names and no internal row counts.

## Design

Design pass based on [unslop](https://heydamir.design/unslop) by Damir Sokolovsky (CC BY 4.0). Warm paper neutrals, one teal accent (`#0E6B5C`), Fraunces for the name and section titles, Inter for the interface, JetBrains Mono for figures and flags. Every text color meets 4.5:1 contrast.

## Contact form

The EmailJS public identifiers have defaults in `components/Contact.tsx`. To override them, set these in `.env.local` and in Vercel:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

## Deploy

Vercel deploys `main` automatically.
