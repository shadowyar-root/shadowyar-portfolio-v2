# Project memory

## Product intent & audience

- Project: personal portfolio "ShadowYar" (`shadowyar-portfolio-v2`), being transformed from a static multi-page site into a professional full-stack web app.
- Owner wants deliberate, engineering-grade decisions with approval gates — no code changes until plan phases are approved.
- Audience: recruiters/clients viewing portfolio; owner as admin (future dashboard).

## Brand personality & voice

- Dark cyber/HUD aesthetic: hacker-terminal, mission-control vibe.
- Voice: technical, personal portfolio tone; keep all existing copy verbatim during migration.

## Visual design & UX direction

- Palette: bg `#020509`, cyan `#00eaff`, green `#00ff9d`, text `#eaffff`, muted, line `rgba(0,234,255,.16)`; purple accent kept as existing identity element (langbar gradient, orb glow).
- Dark glass panels, HUD corner brackets, scanline + vignette overlays (global, via `body::before/::after`).
- Typography: Inter + JetBrains Mono (Google Fonts) with system fallbacks.
- Signature animations: typing/deleting hero title ("SHADOWYAR" ↔ "WEB DEVELOPER", 150ms type / 100ms delete / 1.8s pause), background grid, animated scan line, spinning orb, radar sweep, terminal status rotation (2.2s), scroll-triggered skill meters (IntersectionObserver, 1.4s ease).
- Responsive breakpoints at 850px and 500px; hero title nowrap clamps must be matched exactly (`clamp(3.3rem,8vw,7.2rem)` desktop, `clamp(2.15rem,12vw,3.6rem)` small screens) — flagged as highest-risk conversion detail.
- Accessible mobile menu (aria-expanded, close on link click and Escape).
- Easing constant `cubic-bezier(.2,.8,.2,1)` used throughout.

## Decisions, constraints & rationale

- Target stack (user-chosen): React + TypeScript + Vite, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage), React Router.
- Route paths mirror old `.html` filenames (`/`, `/about`, `/skills`, `/projects`, `/contact`) plus protected `/admin`.
- Approved phase structure: Phase 1 visual conversion (no data changes, side-by-side compare) → Phase 2 DB + contact form → Phase 3 auth/admin CRUD/uploads → Phase 4 cleanup. Future admin features exist but are NOT to be implemented yet.
- Phase 1 detailed step plan presented (scaffold → Tailwind tokens → single Layout component → pages one at a time → hooks port → audit fixes during port → type-check/build/side-by-side verify); awaiting user sign-off before coding.
- `src/` structure agreed: `main.tsx`, `App.tsx`, `index.css`, `components/`, `pages/`, `hooks/` (useTypingTitle, useMobileMenu, useRevealBars, useTerminalStatus), `types/`.
- Header/footer duplicated ×5 pages collapse into one Layout component; skill meter widths become state-driven instead of inline HTML styles.
- No deleting/overwriting originals without explicit migration-plan approval; old static files stay untouched as reference/fallback until Phase 1 verified and approved.
- Future schema agreed: `profile`, `skills`, `projects`, `messages` tables + `project-assets` storage bucket; RLS everywhere (public read for published content, admin-only writes); admin role from server-side claims; contact submissions validated/rate-limited via edge function; no service_role key in frontend.
- Admin authentication will be required for dashboard/write operations (credentials to live in Supabase Auth, never in code).
- Remaining Phase 4 cleanup: remove duplicate `assets/p/profile.jpg`; stray `;` in `@keyframes blink` fixed naturally in new CSS.

## Open questions & assumptions

- Supabase recommended for DB/auth/storage (Bolt's provisioned option); user confirmation pending.
- Storage bucket limits/naming and image sizes not yet specified.
- Admin account creation flow (single fixed admin vs. invite) undecided.
- Contact form spam protection details (edge-function rate limits) not yet configured.
- Phase 1 not yet approved/started; need explicit user go-ahead on the step plan and Supabase choice.