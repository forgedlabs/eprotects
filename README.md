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

### WordPress (headless CMS)

When the `WORDPRESS_URL` environment variable is set (e.g. `https://cms.eprotects.com`),
`lib/cms.ts` reads the editable content from WordPress instead: blog posts, services,
FAQs, legal pages (children of the "Legal" page) and the "Site settings" entry. Edits
show on the site within 5 minutes. If the variable is unset, WordPress is unreachable,
or a field is empty, the content in `lib/` above is used.

WordPress setup (ACF 6.1+ and the WordPress Importer plugin):

1. ACF → Tools → Import: `wordpress/acf-import.json` (post types and fields)
2. Tools → Import → WordPress: `wordpress/content-import.xml` (initial content)

Menu links, button links, footer service groupings and the quote-form service list
stay in `lib/config.ts`.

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
- [ ] Quote form backend — currently a `mailto:` fallback (`components/footer.tsx`)
- [ ] Privacy Policy and Terms pages — currently "coming soon"
- [ ] Blog — all posts are placeholders; replace or hide
- [ ] FAQ facts to confirm: service area, deployment timeline, licensing/insurance
- [ ] Service copy claims to confirm with the client
- [ ] Service and blog photography

## Deployment

Recommended: Vercel. Connect the repository, deploy, then add the real domain.
