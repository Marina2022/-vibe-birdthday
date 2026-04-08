# Vibe Company Birthday — Frontend

Lightweight Next.js + Tailwind landing for the Vibe company birthday.

Quick start

- Requirements: Node 18+ and pnpm (or npm/yarn).
- Install: `pnpm install`
- Dev: `pnpm dev`
- Build: `pnpm build`
- Start (production): `pnpm start`
- Lint: `pnpm lint`

Stack

- Next.js (app router), React, Tailwind CSS, TypeScript.

What’s included

- Main layout: [app/layout.tsx](app/layout.tsx) and page entry [app/page.tsx](app/page.tsx).
- Reusable UI in [components/](components).
- Shared logic hooks in [lib/](lib) (see `useNovosibirskCountdown`).

Notes

- Mobile-first adjustments: components use `text-center lg:text-left` and special mobile images where needed.
- Countdown and pricing now use a centralized Novosibirsk-time hook: [lib/useNovosibirskCountdown.ts](lib/useNovosibirskCountdown.ts).

Project structure

```
/ (project root)
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
│  ├─ AgendaSection.tsx
│  ├─ BuyTicketButton.tsx
│  ├─ ContentWrapper.tsx
│  ├─ CountdownSection.tsx
│  ├─ DressCodeCard.tsx
│  ├─ DressCodeSection.tsx
│  ├─ Footer.tsx
│  ├─ HeroSection.tsx
│  ├─ Marquee.tsx
│  ├─ StageSection.tsx
│  ├─ TicketSection.tsx
│  ├─ ValueSection.tsx
│  ├─ WhiteContainer.tsx
│  └─ WhySection.tsx
├─ lib/
│  └─ useNovosibirskCountdown.ts   — shared hook for Novosibirsk countdown and period flags
├─ public/
│  ├─ fonts/
│  └─ images/
├─ components.json
├─ next-env.d.ts
├─ next.config.mjs
├─ package.json
├─ pnpm-lock.yaml
├─ postcss.config.mjs
├─ tsconfig.json
└─ README.md
```

If you want, I can also add a short dev/debug note showing how to simulate Apr/May periods with `?forcePeriod=` or `localStorage` (useful for QA).
