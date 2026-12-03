# DrishX Landing Page Workspace Instructions

## Project Context
This is the dedicated marketing landing page for **DrishX** (B2B Optical Lens Wholesale Platform).
- Stack: Next.js (App Router), React 19, Tailwind CSS v4, shadcn/ui.
- Monorepo: Turborepo workspace (`apps/web` contains the Next.js app, `packages/ui` contains shadcn components).

## Design System & Brand Identity
Follow [DESIGN.md](file:///c:/app-project/drishx/drishx-landing-page/DESIGN.md) strictly:
- **Brand name:** Always **DrishX** (never OptixFi or invented names).
- **Primary Color:** Amber `#F0A132` (hover: `#E8941F`).
- **Surfaces (Dark Mode Primary):** Background `#0B0F14`, elevated `#0F1620`, text `#EAF0FA`, muted `#AAB2C0`.
- **Primary Button Rule:** Text on amber is ALWAYS dark ink (`#0B0F14`), NEVER white text on amber.
- **Typography:** Cormorant Garamond (display/hero), Geist (sans/body).

## Anti AI-slop (hard rules)
Do **not** add decorative chrome that reads as generic AI landing pages:
- No eyebrow / status **pills** above headlines (e.g. “B2B OPTICAL WHOLESALE”, “Now live”, pulsing dots in rounded-full chips).
- No **shield / check / lock** reassurance rows under CTAs (“Built exclusively for…”, “Trusted by…”, security badge strips).
- No unnecessary **labels, badges, chip clusters, fake trust bars**, or pulsing status indicators used as decoration.
- Prefer clean hierarchy: brand, headline, short support, CTAs — nothing else competing in the first viewport.

## Installed Skills
Repo-local skills live in `.agents/skills/`:
- `frontend-design`: Prevents generic AI templates; guides distinctive visual craft, typography, and layout composition.
- `web-design-guidelines`: Web interface guidelines, accessibility, and visual audit rules.
- `vercel-react-best-practices`: Vercel's 70 performance and clean React guidelines.
- `vercel-composition-patterns`: Clean component composition and state boundaries.
