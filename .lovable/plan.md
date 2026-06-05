## Plan: Vynora Labs landing page

Implement the approved "Cinematic darkness" direction as the home route, using the four cinematic dark renders already generated under `src/assets/`.

### Files
- **`src/styles.css`** — switch to a dark-only token set (background `#09090b`, near-white foreground), set Inter as the global font, add utilities `glass-card`, `radial-glow`, `dot-grid`, and a `.reveal` / `.is-visible` keyframe for scroll fade-up.
- **`src/hooks/use-reveal.tsx`** (new) — IntersectionObserver hook that adds `is-visible` to `.reveal` elements as they enter.
- **`src/routes/index.tsx`** — replace placeholder with the full landing page.

### Sections (matches the chosen prototype)
1. **Fixed nav** — Vynora Labs mark, Services / Products / Expertise links, "Get In Touch" pill.
2. **Hero** — eyebrow chip, oversized headline ("Building Products." / muted "Delivering Solutions."), supporting paragraph, primary + secondary CTAs, then the 21:9 anodized-aluminum hero render with a soft glow below it.
3. **Services bento** — 8/4 + 4/4/8 grid: large Web Architecture glass card, Mobile Apps + AI Agents solid cards, wide Automation card with the node-graph image inset.
4. **Products** — "Internal Labs" header + "Coming Winter 2026" eyebrow, two photographic mockup cards (Project Ether, Aura Insights) with hover scale and status badges.
5. **Stats** — bordered band with four oversized numerals (42 / 9 / 12ms / 100%) and tracked labels.
6. **Contact** — centered glass panel with underline-style inputs (Identity, Contact, Brief), pill "Send Inquiry" button, ambient glow underneath.
7. **Footer** — wordmark, © 2026, social links.

### Polish
- Fixed dot-grid + top radial glow as ambient background.
- All sections wrapped with `.reveal` for scroll fade-up; cards stagger via `animationDelay`.
- Smooth-scroll anchors for in-page nav.
- SEO metadata on the route (title, description, OG).
- Mobile-responsive at every breakpoint.

### Out of scope
No backend, no form submission, no extra routes.

Switch to build mode to apply.