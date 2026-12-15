# Project memory

## Product intent & audience

- Personal portfolio "ShadowYar" (`shadowyar-portfolio-v2`), migrated from a static multi-page site to a full-stack app.
- Owner wants deliberate, engineering-grade decisions with approval gates — no phase proceeds until approved.
- Audience: recruiters/clients viewing the portfolio; owner as admin via dashboard.
- Owner communicates in Persian; assistant replies in Persian.

## Brand personality & voice

- Dark cyber/HUD aesthetic: hacker-terminal, mission-control vibe.
- Original portfolio copy preserved verbatim through migration.

## Visual design & UX direction

- Palette: bg `#020509`, cyan `#00eaff`, green `#00ff9d`, text `#eaffff`, muted, line `rgba(0,234,255,.16)`; purple accent retained as identity element (langbar gradient, orb glow).
- Dark glass panels, HUD corner brackets, scanline + vignette overlays (global `body::before/::after`), background grid, animated scan line, spinning orb, radar sweep.
- Typography: Inter + JetBrains Mono (Google Fonts) with system fallbacks; easing constant `cubic-bezier(.2,.8,.2,1)` throughout.
- Hero title bold with typing/deleting animation cycling ONLY "SHADOWYAR" (types, pauses with blinking caret, deletes, retypes). "WEB DEVELOPER" must never appear in the cycle (latest owner revision).
- Terminal status rotation (2.2s), scroll-triggered skill meters (IntersectionObserver, 1.4s ease, state-driven).
- Responsive breakpoints at 850px and 500px; hero title nowrap clamps must match exactly (`clamp(3.3rem,8vw,7.2rem)` desktop, `clamp(2.15rem,12vw,3.6rem)` small screens) — highest-risk conversion detail.
- Accessible mobile menu (aria-expanded, close on link click and Escape).

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage), React Router.
- Routes mirror old `.html` filenames (`/`, `/about`, `/skills`, `/projects`, `/contact`) plus protected `/admin` and `/admin/login`.
- Original static files moved intact into `legacy/` as reference/fallback; never edited or deleted.
- `src/` structure: `main.tsx`, `App.tsx`, `index.css`, `components/`, `pages/`, `hooks/`, `types/`; shared nav config; Tailwind tokens from the palette above.
- Approved phase plan: Phase 1 visual conversion → Phase 2 DB + contact form → Phase 3 auth/admin CRUD/uploads → Phase 4 cleanup.
- Phase 1 done (type check + build pass). Phase 2/3 largely done (~80–85% of admin panel):
  - Tables `site_profile`, `skills`, `projects`, `messages` with RLS and seed data.
  - `/admin/login` (email + password via Supabase Auth); `/admin` route-protected.
  - Dashboard with four tabs (projects, skills, profile, messages) — full CRUD each.
  - Real contact form persists to DB; public projects/skills/contact pages read from DB.
- Auth requirement: admin authentication required for dashboard/write operations; credentials in Supabase Auth only, never in code; no service_role key in frontend.
- Remaining admin work (~15–20%): wire Home/About pages to DB (name, bio, photo, links), create the owner's Supabase admin account, small "ADMIN" footer link, final test + build.
- Remaining Phase 4 cleanup: remove duplicate `assets/p/profile.jpg`; stray `;` in old `@keyframes blink` resolved by new CSS.

## Open questions & assumptions

- Awaiting owner confirmation to proceed with the remaining admin tasks ("ادامه بده").
- Owner asked whether daily token quota suffices for the remainder — likely yes (small edits + build); if free-plan limit hits, plan upgrade at `bolt.new/pricing` is the fallback.
- Storage bucket limits/naming and image sizes not yet specified.
- Admin account creation flow (single fixed admin vs. invite) still to be decided.
- Contact form spam protection (edge-function validation/rate limiting) not yet configured.