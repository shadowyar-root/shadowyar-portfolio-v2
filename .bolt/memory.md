# Project memory

## Product intent & audience

- Project: personal portfolio "ShadowYar" (`shadowyar-portfolio-v2`), migrated from a static multi-page site into a professional full-stack web app.
- Owner wants deliberate, engineering-grade decisions with approval gates — no phase proceeds until approved.
- Audience: recruiters/clients viewing portfolio; owner as admin (future dashboard).

## Brand personality & voice

- Dark cyber/HUD aesthetic: hacker-terminal, mission-control vibe.
- Voice: technical, personal portfolio tone; original copy preserved verbatim through migration.

## Visual design & UX direction

- Palette: bg `#020509`, cyan `#00eaff`, green `#00ff9d`, text `#eaffff`, muted, line `rgba(0,234,255,.16)`; purple accent kept as existing identity element (langbar gradient, orb glow).
- Dark glass panels, HUD corner brackets, scanline + vignette overlays (global, via `body::before/::after`).
- Typography: Inter + JetBrains Mono (Google Fonts) with system fallbacks.
- Hero title is BOLD with an active typing/deleting animation that cycles ONLY "SHADOWYAR" — types, pauses with blinking caret, deletes, retypes. "WEB DEVELOPER" must never appear in the cycle (latest owner revision, reversing the earlier static-title decision).
- Other retained signature visuals: background grid, animated scan line, spinning orb, radar sweep, terminal status rotation (2.2s), scroll-triggered skill meters (IntersectionObserver, 1.4s ease).
- Responsive breakpoints at 850px and 500px; hero title nowrap clamps must match exactly (`clamp(3.3rem,8vw,7.2rem)` desktop, `clamp(2.15rem,12vw,3.6rem)` small screens) — highest-risk conversion detail.
- Accessible mobile menu (aria-expanded, close on link click and Escape).
- Easing constant `cubic-bezier(.2,.8,.2,1)` used throughout.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage), React Router.
- Route paths mirror old `.html` filenames (`/`, `/about`, `/skills`, `/projects`, `/contact`) plus protected `/admin`.
- Phase 1 (visual conversion) executed: five pages in one Layout component, hooks ported (useTypingTitle restored to typing/deleting of "SHADOWYAR" only + bold title, useMobileMenu, useRevealBars, useTerminalStatus), skill meters state-driven. Type check and production build pass.
- Original static files (five HTML pages, stylesheet, JS, README, profile image) moved intact into `legacy/` as reference/fallback; never edited or deleted.
- `src/` structure: `main.tsx`, `App.tsx`, `index.css`, `components/`, `pages/`, `hooks/`, `types/`; shared nav config; Tailwind tokens from the palette above.
- Approved phase plan: Phase 1 visual conversion → Phase 2 DB + contact form → Phase 3 auth/admin CRUD/uploads → Phase 4 cleanup. Future admin features exist but are NOT to be implemented yet.
- Planned schema: `profile`, `skills`, `projects`, `messages` tables + `project-assets` storage bucket; RLS everywhere (public read for published content, admin-only writes); admin role from server-side claims; contact submissions validated/rate-limited via edge function; no service_role key in frontend.
- Admin authentication will be required for dashboard/write operations (credentials in Supabase Auth, never in code).
- Remaining Phase 4 cleanup: remove duplicate `assets/p/profile.jpg`; stray `;` in `@keyframes blink` fixed naturally in new CSS.

## Open questions & assumptions

- Supabase recommended for DB/auth/storage (Bolt's provisioned option); user confirmation pending.
- Phase 1 done and building with revised hero animation; awaiting owner's visual comparison against `legacy/index.html` and go-ahead for Phase 2 (DB schema + real contact form).
- Storage bucket limits/naming and image sizes not yet specified.
- Admin account creation flow (single fixed admin vs. invite) undecided.
- Contact form spam protection details (edge-function rate limits) not yet configured.