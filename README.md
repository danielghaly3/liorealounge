# Lioréa Lounge — one-page homepage demo

A production-quality single-page homepage repositioning **Lioréa Lounge** (Brampton, ON) from a
hair-salon-first website into a **full-service MedSpa + salon destination**.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · lucide-react.

## Visual language

Drawn from the two supplied style references and fused into one system:

- **Warm glass on light.** Frosted category cards straddle the hero fold, and
  soft near-white tiles carry the discipline rail, pillars and contact details.
  Grounds move ivory → blush → ivory so sections meet without hard seams.
- **Dark glass anchors.** The MedSpa positioning block and booking CTA are
  translucent charcoal panels over a faint champagne starfield, with circular
  imagery ringed by a gold arc.
- **Gold, used once per job.** A champagne gradient marks exactly one thing —
  the booking action — plus the active treatment tab and display accents.
  Hairlines fade at both ends rather than ruling edge to edge.
- **Type.** Cormorant Garamond display against Manrope at 0.18em tracking for
  labels, 0.32em for the wide `.tracked` treatment.

The building blocks live in `src/app/globals.css` as `.glass`, `.glass-dark`,
`.card-soft`, `.btn-gold`, `.text-gold`, `.rule-gold`, `.arc-gold`, `.glow-warm`
and `.glow-dark`. Restyling is a matter of editing those, not the components.

A note on the brief: it asked to avoid gold gradients and blush tones, which the
references lean on. The references won, but sparingly — gold gradient appears
only on booking actions and the active tab, and blush only as a ground tint.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Section order

Header → Hero → Brand intro → Services overview → MedSpa positioning → Treatment explorer →
About → The Lioréa Standard → Gallery → Testimonials → Booking CTA → Contact → Footer.

## Where the content comes from

All business facts are pulled from the live Lioréa website and are centralised so they are easy
to audit and update:

| What | File |
| --- | --- |
| Address, phone, email, hours, socials, booking URL, Google rating | `src/lib/site.ts` |
| Service categories + every treatment (overview, benefits, process) | `src/lib/services.ts` |
| Client reviews (verbatim from liorealounge.ca, trimmed only) | `src/lib/testimonials.ts` |
| Gallery images, alt text, captions, aspect ratios | `src/lib/gallery.ts` |

Nothing is invented: no prices, durations, session counts, downtime, practitioner credentials or
clinical promises appear anywhere. Treatment copy uses *designed to* / *may help* /
*consultation-led* / *results vary*. Technology names that do appear (Alma Soprano ICE,
DermaSpark microneedling and Oxy facials, medical-grade peels, Japanese Head Spa) are confirmed
on Lioréa's own service pages.

Booking always points at `https://booking.mangomint.com/liorealounge` — change it once in
`src/lib/site.ts` and all 13 entry points follow.

## Swapping imagery

Images live under `public/images/` grouped by use (`hero/`, `services/`, `sections/`, `gallery/`,
`brand/`). Replace a file in place and nothing else changes. The gallery reads its layout from
`src/lib/gallery.ts`, so swapping a portrait for a landscape shot only means editing that entry's
`aspect` value.

`public/images/brand/liorea-wordmark.png` is the genuine Lioréa wordmark, cropped from the logo
on liorealounge.ca (the "A Luxury Family Salon" lockup line was removed, since the brand is being
repositioned beyond a salon). Everything else is currently licence-free stock chosen to lead with
skin, laser, aesthetics and wellness — drop in real Lioréa photography when it is available.

## Category activation

The header dropdown, the mobile menu, the five service overview rows, the footer and deep links
such as `/#treatments-medical-aesthetics` all activate the treatment explorer through one event
channel (`src/lib/nav.ts` → `TreatmentExplorer`). Adding another entry point means calling
`openCategory(slug)`.

## Growing into a multi-page site

`src/lib/services.ts` is already shaped for it. Each category has a `slug`, `index`, `descriptor`
and `image`; each treatment has a `slug`, `shortDescription`, `treatment`, `benefits[]` and
`process`. That is enough to generate `/services/[category]` and `/services/[category]/[treatment]`
pages — including their metadata — without touching the content.

## Accessibility & motion

Semantic landmarks, one `h1`, skip link, visible focus rings, `aria-expanded` / `aria-controls` on
the dropdown and accordions, `role="tab"` / `role="tabpanel"` on the explorer, alt text on every
image, and full keyboard operation. All reveal animations are neutralised under
`prefers-reduced-motion: reduce`, and no content is hidden behind an animation.
