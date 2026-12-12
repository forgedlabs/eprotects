# eProtects Website

Marketing site for **eProtects** — licensed, professionally trained security personnel
(guarding, mobile patrols, event security) based in Amsterdam. Visitors browse services
and request a quote.

Built on Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Motion
and Lenis. Adapted from a commercial landing-page template — see `LICENSE` (must be kept).
The original adaptation brief is in `nextjs-eprotects-adaptation-prompt.md`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build (all pages are statically generated) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run format` | Prettier |

## Pages

| Route | Source |
|---|---|
| `/` | `app/page.tsx` — Hero, intro, Services grid, How it works, Insights, FAQ, Footer + quote form |
| `/services/[slug]` | `app/services/[slug]/page.tsx` — 8 service pages |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` — blog posts |
| `/sitemap.xml`, `/robots.txt`, OG image | `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` |

## Where content lives

Components contain no copy — edit content in `lib/`:

- `lib/config.ts` — brand, contact details, nav links, hero, how it works, FAQ, footer, quote form
- `lib/services.ts` — the 8 services (page copy, SEO title/description, related services)
- `lib/blog.ts` — blog posts
- `lib/metadata.ts` — site-wide SEO defaults and the `createMetadata()` helper

Keeping content in these files is intended to make a later move to WordPress-fetched
content a data-layer swap rather than a component rewrite.

## Styling

Brand colours are CSS variables in `app/globals.css` (`:root` for light, `.dark` for dark):
navy `#14304D`, gold `#C0A54E`. Gold is used for fills and accents only — not as text on
light backgrounds (fails contrast).

## Images

- Hero: `public/hero-lobby.jpg`
- Service photos: `public/images/services/<slug>.jpg`
- Blog photos: `public/images/blog/<slug>.jpg`

Missing service/blog images fall back to an icon panel automatically — drop files in with
the matching slug name, no code changes needed. Source brand assets are in `docs/`.

## Before launch

- [ ] Real domain — `siteConfig.url` in `lib/config.ts` (currently a placeholder)
- [ ] Quote form email — `app/api/quote/route.ts` sends via Resend to `info@eprotects.com` from `quotes@mail.eprotects.com`. Needs the mail.eprotects.com subdomain verified in Resend and `RESEND_API_KEY` set in Vercel (and in `.env.local` to test locally)
- [ ] Privacy Policy and Terms pages — currently "coming soon"
- [ ] Blog — all posts are placeholders; replace or hide
- [ ] FAQ facts to confirm: service area, deployment timeline, licensing/insurance
- [ ] Service copy claims to confirm with the client
- [ ] Service and blog photography

## Deployment

Recommended: Vercel. Connect the repository, deploy, then add the real domain.
