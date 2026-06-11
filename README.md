# Karmik Skill Sell Platform

Personal storefront for **Karmik AI** — a one-person shop where Kartik sells
hand-built Claude skills (modular AI capabilities) direct to his audience.

Frontend only, v1. There's **no real checkout yet** — Buy buttons route to a
per-skill hold-the-spot page (`/checkout/[skill]`) that opens a `mailto:` so
buyers can reach out while real payments are wired up in v2.

## Stack

- **Next.js 16** (App Router) + **TypeScript** — fast, statically pre-rendered, trivial to deploy on Vercel.
- **Tailwind CSS v4** — design tokens defined in `app/globals.css`.
- **Fonts:** Fraunces (serif display) × Geist Sans (body) × Geist Mono (labels/prices).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (home + 6 checkout pages prerendered)
```

## Structure

```
app/
  layout.tsx                  # fonts + metadata
  globals.css                 # Tailwind v4 + design tokens, aurora/grain/grid effects
  page.tsx                    # home: Nav · Hero · SkillsGrid · About · Footer
  checkout/[skill]/page.tsx   # per-skill placeholder "reserve" page (mailto)
components/                   # Nav, Hero, SkillCard, SkillsGrid, About, Footer
lib/skills.ts                # skill catalog (name, tagline, price, tags) — edit here
```

To add or change skills, edit `lib/skills.ts` — the grid and checkout routes
are generated from it.
