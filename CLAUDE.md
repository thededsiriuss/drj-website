# Dr. Joshi's Website — Build Rules

Project: drjoshis.in | Next.js 14 App Router + TypeScript + Tailwind + Framer Motion

## Design System (locked)

**Colors:** Navy (#1B3A6B) · Forest green (#2D6A4F) · Parchment (#F7F3EC) · Ink (#1A1A1A)
**Green rule:** Forest = CTA color, accent, text highlights, tags, checkmarks, pill borders. Never a full section background.
**No orange anywhere.** All CTAs use forest green (`--cta: #2D6A4F`). `.btn-forest` for primary green CTAs.
**Typography:** H1 = Cormorant Garamond. All else = Inter. Eyebrow = 11px uppercase tracking-[0.15em].
**Buttons:** `.btn-navy` · `.btn-forest` · `.btn-ghost-navy` · `.btn-ghost-white` — all pill-shaped (`rounded-full`) from globals.css. No dot suffix. Button text uppercase, centered. Never inline button styles — use classes only.
**Shadows:** `.card-shadow` · `.card-shadow-lg` · `.card-shadow-hover` — use on all cards, images, boxes.
**Highlight text:** `.text-highlight` (forest green, for light bg) · `.text-highlight--light` (#52B788, for dark/navy bg).
**Animation:** FadeIn component (`components/ui/FadeIn.tsx`) for scroll sections. Framer `motion.` for load animations.
**Images:** Always `next/image`. Always Unsplash with verified 200 status. No duplicate photo IDs.

## Pages (SOW)

| Status | Path | Description |
|--------|------|-------------|
| ✅ | `/` | Home (12 sections) |
| ✅ | `/about` | About Dr. Joshi |
| ✅ | `/treatments` | Treatments listing with filter |
| ✅ | `/treatments/[slug]` | Individual treatment pages (6 slugs) |
| ✅ | `/success-stories` | Patient stories + video grid |
| ✅ | `/blog` | Blog listing |
| ✅ | `/blog/[slug]` | Blog post (4 posts) |
| ✅ | `/faqs` | FAQs with tab categories |
| ✅ | `/overseas` | Overseas patients |
| ✅ | `/contact` | Contact + booking form |
| ✅ | `/ckd-kidney-treatment` | SEO: CKD landing page |
| ✅ | `/cancer-ayurveda` | SEO: Cancer landing page |
| ✅ | `/lifestyle-disorders` | SEO: Lifestyle landing page |
| ✅ | `/integrative-recovery` | SEO: Integrative landing page |
| ✅ | `/privacy` | Privacy Policy shell |
| ✅ | `/terms` | Terms of Use shell |

## Per-Page Checklist
- [ ] Metadata (title, description, keywords, OG)
- [ ] Mobile-first layout
- [ ] FadeIn on all scroll sections
- [ ] Ends with FinalCTA (or CTA section)
- [ ] Images verified 200, no duplicates
- [ ] Green used as accent only
- [ ] Matches SOW requirements (§4 functional modules)

## Shared Layout
Navbar + Footer + WhatsAppWidget already in `app/layout.tsx`. Every page gets these automatically.

## Key Phone / WhatsApp
+91 90753 90753 → `https://wa.me/919075390753`

## Component Reuse
- `FinalCTA` — reuse on every page as last section
- `FadeIn` — wrap every scroll section block
- `eyebrow-pill` / `eyebrow-pill--light` — section labels
- Card types: **Type A** (service/treatment — image top, btn-navy full-width), **Type B** (dark explainer — photo bg + checklist), **Type C** (minimal light — icon + large title). See DESIGN_PRINCIPLES.md §IV for full specs.

## Design Reference
Full design system, content principles, section templates, and component specs: `DESIGN_PRINCIPLES.md`

## Pending Builds (approved, not yet built)
- Philosophy page (`/philosophy`) — dark hero + pillars + CTA
- `TreatmentCard` component (Type A) — replaces current slider/grid cards
- `TreatmentExplainer` section — Type B/C horizontal scroll with hover reveal
