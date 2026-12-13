# Project memory

## Product intent & audience

- Project: personal portfolio "ShadowYar" (`shadowyar-portfolio-v2`), being transformed from a static multi-page site into a professional full-stack web app.
- Owner wants deliberate, engineering-grade decisions with approval gates — no code changes until plan phases are approved.
- Audience: recruiters/clients viewing portfolio; owner as admin (future dashboard).

## Brand personality & voice

- Dark cyber/HUD aesthetic: hacker-terminal, mission-control vibe.
- Voice: technical, personal portfolio tone; keep all existing copy verbatim during migration.

## Visual design & UX direction

- Palette: bg `#020509`, cyan `#00eaff`, green `#00ff9d`; dark glass panels, HUD corner brackets, scanline + vignette overlays.
- Typography: Inter + JetBrains Mono (Google Fonts) with system fallbacks.
- Signature animations: typing/deleting hero title ("SHADOWYAR" ↔ "WEB DEVELOPER"), background grid, scan line, spinning orb, radar sweep, scroll-triggered skill meters (IntersectionObserver).
- Responsive breakpoints at 850px and 500px; accessible mobile menu (Escape key, aria-expanded).
- All of this must be preserved pixel-faithfully; port CSS custom properties into Tailwind theme tokens.

## Decisions, constraints & rationale

- Target stack (user-chosen): React + TypeScript + Vite, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage), React Router.
- Route paths mirror old `.html` filenames (`/`, `/about`, `/skills`, `/projects`, `/contact`) plus protected `/admin`.
- Migration plan approved structure: Phase 1 visual conversion (no data changes, side-by-side compare) → Phase 2 DB + contact form → Phase 3 auth/admin CRUD/uploads → Phase 4 cleanup. Future admin features exist but are NOT to be implemented yet.
- No deleting/overwriting originals without explicit migration-plan approval; old static files stay until Phase 1 verified.
- Future schema agreed: `profile`, `skills`, `projects`, `messages` tables + `project-assets` storage bucket; RLS everywhere (public read for published content, admin-only writes); admin role from server-side claims; contact submissions validated/rate-limited via edge function; no service_role key in frontend.
- Admin authentication will be required for dashboard/write operations (credentials to live in Supabase Auth, never in code).
- Known issues to fix during port: duplicated header/footer markup ×5, hard-coded content, blink keyframes stray `;`, inline meter widths (move to state-driven animation), duplicate `assets/p/profile.jpg` to remove in Phase 4.

## Open questions & assumptions

- Assumed Supabase over Bolt Database — confirm choice.
- Storage bucket limits/naming and image sizes not yet specified.
- Admin account creation flow (single fixed admin vs. invite) undecided.
- Contact form spam protection details (edge-function rate limits) not yet configured.
- Phase 1 not yet approved/started; awaiting user sign-off on audit and plan.