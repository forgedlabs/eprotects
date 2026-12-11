Turn this Next.js 16 template (React Bits Pro, in this folder) into a homepage for
eProtects, a professional physical security company. Keep the template's design,
animations, dark mode, and accessibility. Replace all content and branding with what's
below.

**Scope note:** this produces a single-page site (the template has no routing beyond
anchor links). This is intentional for now — it is NOT a replacement for the existing
WordPress build's multi-page structure (services, industries, locations, case studies,
careers, insights). That's a separate, later decision. Treat this as its own homepage
project.

**Content-type note:** this template is built for a SaaS product (pricing tiers,
sign-in, a waitlist). eProtects sells bespoke quoted security contracts, not software —
adapt accordingly, per the instructions below. Don't force-fit SaaS patterns that don't
apply.

## About the product
- Name: eProtects
- Tagline: "Security Beyond Expectations"
- Description: eProtects provides licensed, professionally trained security
  personnel — guarding, mobile patrols, and event security — for businesses that need
  accountable protection with a direct line to leadership, not layers of regional
  management.
- Website URL: TBD — use https://eprotects.com as a placeholder in sitemap.ts /
  robots.ts / metadata, and flag clearly in your summary that this needs the real
  domain swapped in before launch.
- Social handle: none supplied yet — omit social links entirely rather than showing
  empty or placeholder icons.
- Main CTA: "Request a Quote" → scrolls to the #quote section (the form, see below).
- Sign-in link: remove entirely — not applicable, this isn't a software product.
- Brand colors: primary `#14304D` (navy), secondary `#C0A54E` (gold). Update both
  `:root` and `.dark` in app/globals.css. Check contrast carefully in both modes —
  gold text/links are NOT reliably readable on light backgrounds (measured ~2.4:1,
  fails AA) — use gold only for fills/accents/icons on dark surfaces, not as a text
  color on light ones. Navy-on-white and white-on-navy are both safe (13:1+).
- Logo: real files exist at docs/logo-assets/ (copied earlier into this project) —
  eProtects-Logo-Horizontal-blue.svg for light backgrounds/header, and the full
  favicon set (favicon.ico, favicon-16x16.png, favicon-32x32.png, favicon-48x48.png,
  favicon-192x192.png, favicon-512x512.png, apple-touch-icon.png) — copy these into
  public/ and app/, replacing icon.svg, apple-icon.svg, favicon.ico, and the
  site.webmanifest references. Use icon-navy-gold.png (also in docs/logo-assets/) for
  any square icon-only placement.

## Content for each section

**Hero headline (3 parts, matching the template's existing structure):**
- Line 1: "Professional Security"
- Line 2: "You Can Actually"
- Accent (styled distinctly, like the template's current italic accent word): "Rely On"

**Subheadline:** "Licensed, trained guards deployed across every industry we serve —
assessed, staffed, and managed end to end, with a direct line to your account manager."

**Features (bento grid) — 5 items, title + one line each:**
1. Trained, Licensed Personnel — Every officer is vetted, licensed, and trained to our
   own operational standard, not the industry minimum.
2. Tailored to Your Site — No generic guarding template — every deployment starts with
   a real assessment of your specific risks and traffic patterns.
3. Direct Line to Leadership — A horizontal structure means your account manager talks
   to decision-makers directly, not a regional office three layers up.
4. Structured Reporting — Every shift, patrol, and incident is logged and reported
   with the precision of an audit trail, not a vague note.
5. Built on Real Operational Discipline — Rooted in logistics and operations
   backgrounds, we treat your site like a system to be managed, not a door to be
   watched.

**How it works — 3 steps** (condensed from the full 5-step process used on the
WordPress build; note this condensing in your summary so it's not silently
inconsistent with the other project):
1. Tell Us What You Need — We assess your risks, traffic patterns, and requirements
   before proposing anything.
2. We Build Your Plan — A tailored staffing and protocol plan built for your specific
   site, not a template.
3. We Deploy & Stay in Touch — Officers deploy with a direct line to your account
   manager for as long as the contract runs.

**Pricing:** remove the pricing table/plans section entirely — replace with a single
CTA card: "Every engagement is quoted to the site. Tell us what you need and we'll
build a plan." → button: "Request a Quote" → #quote.

**FAQ — 6 questions.** Use real, confirmable answers where they exist; mark anything
that would require inventing a policy or fact as [NEEDS REAL INPUT] rather than
guessing — do not publish a guess as fact:
1. What services does eProtects provide? → Security guarding, object security, event
   security, mobile patrols, construction site security, reception/hospitality
   security, corporate security, and temporary security solutions.
2. Where is eProtects based, and what areas do you serve? → Based in Amsterdam
   (Hessenbergweg 8, 1101 BT Amsterdam). [NEEDS REAL INPUT: confirm the actual service
   area/region to state here]
3. How do I get a quote? → Use the Request a Quote form on this page, call
   +31 6 16762019, or email info@eprotects.com.
4. What are your office hours? → Mon–Fri, 10:00–18:00. [NEEDS REAL INPUT: clarify
   whether deployed security operations run outside these hours, e.g. overnight
   patrols/guarding — office hours and field coverage are likely different and
   shouldn't be conflated without confirming]
5. How quickly can you deploy? → [NEEDS REAL INPUT: no turnaround commitment has been
   confirmed yet — do not invent a number]
6. Are your officers licensed and insured? → [NEEDS REAL INPUT: confirm before
   publishing — this is a factual/legal claim, not a style choice]

**Testimonials:** remove this section entirely. No real testimonials have been
supplied — do not fill it with invented quotes or names.

**Logo strip of customers:** remove this section entirely. No real client logos have
been supplied.

**Footer:**
- Links: anchor links only (#features, #how-it-works, #faq, #quote) — there's no
  multi-page structure in this build.
- Contact: +31 6 16762019, info@eprotects.com, Hessenbergweg 8, 1101 BT Amsterdam,
  Mon–Fri 10:00–18:00.
- Legal: Privacy Policy / Terms — not supplied yet. Add placeholder links clearly
  marked (e.g. a visible "Coming soon" state or disabled styling) rather than linking
  to nothing or a 404.
- Copyright: © 2026 eProtects. All rights reserved.

**Waitlist/email capture:** replace entirely with a real Request-a-Quote form (id
`quote` for the anchor link), with these fields: Name, Company, Email, Phone,
Location, Service Required (select, populated from the 8 services above), Required
Start Date (date), Message. On submit, use a mailto: fallback (open the visitor's
email client pre-filled with the form data addressed to info@eprotects.com) — this is
a temporary, working default; flag clearly in your summary that a real form backend
(Formspree, Resend, etc.) should replace this before relying on it for real leads.

## What to do
1. Read the whole project first (app/, components/, lib/, public/). Note: the README
   says lib/config.ts is the single source of truth, but most components hardcode
   their text (hero.tsx, pricing.tsx, faq.tsx, testimonials.tsx, how-it-works.tsx,
   features-bento.tsx, header.tsx, footer.tsx), and lib/config.ts and lib/metadata.ts
   each define a separate `siteConfig`.
2. Refactor so ALL content lives in lib/config.ts (merge the two siteConfigs), and
   every component imports its text/arrays from there — this matters extra here since
   the plan is to eventually swap this static content for data fetched from
   WordPress; a clean single source of truth now makes that swap much easier later.
3. Fill in config.ts with the content above.
4. Update theme colors in app/globals.css (:root and .dark) to the navy/gold values
   above, checking contrast per the note under Brand colors.
5. Replace branding: every "Circular" and "React Bits Pro" reference, the logo in
   header and footer, app/icon.svg, apple-icon.svg, favicon, site.webmanifest, and
   SEO metadata/Open Graph (generate a simple og-image using the real logo if one
   doesn't exist).
6. Remove public/dashboardmock.png and its usage in hero.tsx entirely — it's a SaaS
   product-dashboard mockup and doesn't apply here. Replace public/BG.jpg with the
   real photo at docs/hero-assets/hero-lobby.jpg (and .webp) — an actual eProtects
   officer at a reception desk, already approved for use. Remove public/mock-logos/
   entirely along with the logo-loop component's usage of them (ties to the removed
   Testimonials/customer-logo sections above).
7. Make every remaining "#" link point to a real in-page anchor (#features,
   #how-it-works, #faq, #quote) — there should be no dead links left.
8. Update sitemap.ts and robots.ts with the placeholder domain, flagged for swap.
9. Keep the LICENSE file and its copyright notice — the commercial license requires
   it; do not remove or alter it.
10. Run `npm install`, `npm run typecheck`, `npm run lint`, and `npm run build`, and
    fix any errors. Then run `npm run dev` and check the page in light and dark mode,
    at desktop and mobile widths.
11. When done, list explicitly: every [NEEDS REAL INPUT] item above, the placeholder
    domain, and the mailto form fallback — these are the punch-list items before this
    can be called launch-ready. Then tell me how to deploy (Vercel recommended).
