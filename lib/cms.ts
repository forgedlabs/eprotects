/**
 * ============================================================================
 * CMS (HEADLESS WORDPRESS)
 * ============================================================================
 *
 * Reads editable content from the WordPress REST API at WORDPRESS_URL
 * (e.g. https://cms.eprotects.com). Each getter returns the same shapes the
 * components already use, and falls back to the content in lib/*.ts when
 * WORDPRESS_URL is unset, WordPress is unreachable, or a field is left empty.
 *
 * WordPress side: wordpress/acf-import.json (fields) and
 * wordpress/content-import.xml (initial content).
 */

import { blogPosts, type BlogBlock, type BlogInline, type BlogPost } from "@/lib/blog";
import {
  faqConfig,
  footerConfig,
  heroConfig,
  howItWorksConfig,
  quoteFormConfig,
  siteConfig,
} from "@/lib/config";
import { legalDocuments, type LegalBlock, type LegalDocument } from "@/lib/legal";
import { services as fallbackServices, type Service } from "@/lib/services";
import { cache } from "react";

// Edits in WordPress show on the site within this many seconds.
export const CMS_REVALIDATE_SECONDS = 300;

const WORDPRESS_URL = process.env.WORDPRESS_URL?.replace(/\/+$/, "");

/* ---------------------------------------------------------------------------
 * Fetching
 * ------------------------------------------------------------------------- */

type WPRendered = { rendered: string };
type WPMedia = { source_url?: string };
interface WPEntry {
  id: number;
  slug: string;
  date: string;
  parent?: number;
  menu_order?: number;
  title: WPRendered;
  content: WPRendered;
  excerpt?: WPRendered;
  acf?: Record<string, unknown>;
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
    "wp:term"?: { taxonomy: string; name: string }[][];
  };
}

async function wpGet<T>(path: string): Promise<T | null> {
  if (!WORDPRESS_URL) return null;
  try {
    const res = await fetch(`${WORDPRESS_URL}/wp-json/wp/v2/${path}`, {
      next: { revalidate: CMS_REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (error) {
    console.error(`[cms] ${path} failed, using built-in content:`, error);
    return null;
  }
}

// Published entries of a type; null on failure, and an empty list counts as failure
// so a misconfigured or emptied CMS never blanks the site.
async function wpList(path: string): Promise<WPEntry[] | null> {
  const sep = path.includes("?") ? "&" : "?";
  const list = await wpGet<WPEntry[]>(`${path}${sep}per_page=100&status=publish`);
  return list && list.length > 0 ? list : null;
}

/* ---------------------------------------------------------------------------
 * HTML helpers (WordPress returns rendered HTML)
 * ------------------------------------------------------------------------- */

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  ndash: "–",
  mdash: "—",
};

function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n = code[1]?.toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

// Plain text; <br> becomes a newline.
function stripTags(html: string): string {
  return decodeEntities(html.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, ""));
}

function toText(html: string): string {
  return stripTags(html).trim();
}

type HtmlBlock =
  | { tag: "h2" | "h3" | "h4" | "p"; html: string }
  | { tag: "ul" | "ol"; items: string[] };

// Top-level headings, paragraphs and lists, in document order.
function parseBlocks(html: string): HtmlBlock[] {
  const blocks: HtmlBlock[] = [];
  const re = /<(h[2-4]|p|ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  for (const m of html.matchAll(re)) {
    const tag = m[1]!.toLowerCase() as HtmlBlock["tag"];
    const inner = m[2]!;
    if (tag === "ul" || tag === "ol") {
      const items = [...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((li) => li[1]!);
      blocks.push({ tag, items });
    } else if (toText(inner)) {
      blocks.push({ tag, html: inner });
    }
  }
  return blocks;
}

// Turns absolute links to this site (or the CMS) into site-relative paths.
function localHref(href: string): string {
  const decoded = decodeEntities(href);
  for (const origin of [siteConfig.url, WORDPRESS_URL]) {
    if (origin && decoded.startsWith(origin)) return decoded.slice(origin.length) || "/";
  }
  return decoded;
}

function toInline(html: string): BlogInline[] {
  const parts: BlogInline[] = [];
  // Text between links keeps its spaces; only the paragraph's outer edges are trimmed.
  const pushText = (s: string) => {
    const text = stripTags(s);
    if (text) parts.push(text);
  };
  let last = 0;
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    pushText(html.slice(last, m.index));
    parts.push({ text: toText(m[2]!), href: localHref(m[1]!) });
    last = m.index + m[0].length;
  }
  pushText(html.slice(last));

  const first = parts[0];
  if (typeof first === "string") parts[0] = first.trimStart();
  const lastPart = parts.at(-1);
  if (typeof lastPart === "string") parts[parts.length - 1] = lastPart.trimEnd();
  return parts.filter((p) => p !== "");
}

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
// CMS value when filled in, otherwise the built-in one.
const pick = (v: unknown, fallback: string): string => str(v) || fallback;

function featuredImage(entry: WPEntry): string | undefined {
  return entry._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
}

/* ---------------------------------------------------------------------------
 * Site settings (contact, hero, how it works, section texts)
 * ------------------------------------------------------------------------- */

export interface SiteContent {
  contact: typeof siteConfig.contact;
  hero: typeof heroConfig;
  howItWorks: typeof howItWorksConfig;
  faq: { title: string; description: string };
  quote: { title: string; description: string };
  copyright: string;
}

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const list = await wpList("site-settings?orderby=date&order=asc");
  const f = list?.[0]?.acf ?? {};
  const phone = pick(f.phone, siteConfig.contact.phone);

  return {
    contact: {
      phone,
      phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
      email: pick(f.email, siteConfig.contact.email),
      address: pick(f.address, siteConfig.contact.address),
      hours: pick(f.hours, siteConfig.contact.hours),
    },
    hero: {
      ...heroConfig,
      headline: {
        line1: pick(f.hero_line1, heroConfig.headline.line1),
        line2Prefix: pick(f.hero_line2_prefix, heroConfig.headline.line2Prefix),
        accent: pick(f.hero_accent, heroConfig.headline.accent),
      },
      subheadline: pick(f.hero_subheadline, heroConfig.subheadline),
    },
    howItWorks: {
      ...howItWorksConfig,
      title: pick(f.how_title, howItWorksConfig.title),
      description: pick(f.how_description, howItWorksConfig.description),
      steps: howItWorksConfig.steps.map((step, i) => ({
        title: pick(f[`step${i + 1}_title`], step.title),
        description: pick(f[`step${i + 1}_text`], step.description),
      })),
    },
    faq: {
      title: pick(f.faq_title, faqConfig.title),
      description: pick(f.faq_description, faqConfig.description),
    },
    quote: {
      title: pick(f.quote_title, quoteFormConfig.title),
      description: pick(f.quote_description, quoteFormConfig.description),
    },
    copyright: pick(f.copyright, footerConfig.copyright),
  };
});

/* ---------------------------------------------------------------------------
 * Services
 * ------------------------------------------------------------------------- */

const SERVICE_ICONS: Service["icon"][] = [
  "ShieldCheck",
  "Boxes",
  "PartyPopper",
  "Car",
  "HardHat",
  "ConciergeBell",
  "Building2",
  "Siren",
];

function serviceSections(html: string): Service["sections"] {
  const sections: Service["sections"] = [];
  for (const block of parseBlocks(html)) {
    if (block.tag === "h2" || block.tag === "h3" || block.tag === "h4") {
      sections.push({ heading: toText(block.html), body: "" });
    } else {
      const text = "items" in block ? block.items.map(toText).join("\n") : toText(block.html);
      const current = sections.at(-1) ?? sections[sections.push({ heading: "", body: "" }) - 1]!;
      current.body = current.body ? `${current.body}\n\n${text}` : text;
    }
  }
  return sections;
}

export const getServices = cache(async (): Promise<Service[]> => {
  const list = await wpList("services?orderby=date&order=asc&_embed=wp:featuredmedia");
  if (!list) return fallbackServices;

  const slugById = new Map(list.map((e) => [e.id, e.slug]));
  return list.map((e): Service => {
    const f = e.acf ?? {};
    const base = fallbackServices.find((s) => s.slug === e.slug);
    const icon = str(f.icon) as Service["icon"];
    const related = Array.isArray(f.related_services) ? f.related_services : [];
    const navLabel = pick(f.nav_label, toText(e.title.rendered));
    const sections = serviceSections(e.content.rendered);

    return {
      slug: e.slug,
      icon: SERVICE_ICONS.includes(icon) ? icon : (base?.icon ?? "ShieldCheck"),
      navLabel,
      teaser: pick(f.teaser, base?.teaser ?? ""),
      heroTitle: pick(f.hero_title, base?.heroTitle ?? navLabel),
      heroLead: pick(f.hero_lead, base?.heroLead ?? ""),
      sections: sections.length > 0 ? sections : (base?.sections ?? []),
      ctaHeading: pick(f.cta_heading, base?.ctaHeading ?? ""),
      ctaBody: pick(f.cta_body, base?.ctaBody ?? ""),
      seoTitle: pick(f.seo_title, base?.seoTitle ?? `${navLabel} | ${siteConfig.name}`),
      metaDescription: pick(f.meta_description, base?.metaDescription ?? ""),
      image: featuredImage(e) ?? `/images/services/${e.slug}.jpg`,
      relatedSlugs: related
        .map((id) => slugById.get(Number(id)))
        .filter((s): s is string => Boolean(s)),
    };
  });
});

export async function getService(slug: string): Promise<Service | undefined> {
  return (await getServices()).find((s) => s.slug === slug);
}

/* ---------------------------------------------------------------------------
 * Blog
 * ------------------------------------------------------------------------- */

function blogBody(html: string): BlogBlock[] {
  return parseBlocks(html).flatMap((block): BlogBlock[] => {
    if ("items" in block) return block.items.map((item) => toInline(item));
    if (block.tag !== "p") return [{ heading: toText(block.html) }];
    const inline = toInline(block.html);
    return [inline.length === 1 && typeof inline[0] === "string" ? inline[0] : inline];
  });
}

function readTime(html: string): string {
  const words = toText(html).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const list = await wpList("posts?orderby=date&order=desc&_embed=wp:featuredmedia,wp:term");
  if (!list) return blogPosts;

  return list.map((e): BlogPost => {
    const f = e.acf ?? {};
    const category = e._embedded?.["wp:term"]?.flat().find((t) => t.taxonomy === "category")?.name;
    const seoTitle = str(f.seo_title);
    return {
      slug: e.slug,
      category: category && category !== "Uncategorized" ? decodeEntities(category) : "Insights",
      title: toText(e.title.rendered),
      ...(seoTitle ? { seoTitle } : {}),
      excerpt: toText(e.excerpt?.rendered ?? ""),
      date: e.date,
      readTime: pick(f.read_time, readTime(e.content.rendered)),
      image: featuredImage(e) ?? `/images/blog/${e.slug}.jpg`,
      body: blogBody(e.content.rendered),
    };
  });
});

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  return (await getBlogPosts()).find((p) => p.slug === slug);
}

/* ---------------------------------------------------------------------------
 * FAQ
 * ------------------------------------------------------------------------- */

export type FaqItem = { question: string; answer: string };

export const getFaqItems = cache(async (): Promise<FaqItem[]> => {
  const list = await wpList("faqs?orderby=menu_order&order=asc");
  if (!list) return faqConfig.items;
  return list.map((e) => ({
    question: toText(e.title.rendered),
    answer: parseBlocks(e.content.rendered)
      .map((b) => ("items" in b ? b.items.map(toText).join("\n") : toText(b.html)))
      .join("\n\n"),
  }));
});

/* ---------------------------------------------------------------------------
 * Legal pages (WordPress pages under the "Legal" parent page)
 * ------------------------------------------------------------------------- */

function legalBlocks(html: string): LegalBlock[] {
  const blocks = parseBlocks(html).map((block): LegalBlock => {
    if ("items" in block) return { ul: block.items.map(toText) };
    if (block.tag === "h2") return { h2: toText(block.html) };
    if (block.tag !== "p") return { h3: toText(block.html) };

    // "<strong>Term</strong><br>Definition" → definition row
    const dl = block.html.match(/^\s*<strong>([\s\S]*?)<\/strong>\s*<br\s*\/?>([\s\S]*)$/i);
    if (dl) return { dl: [[toText(dl[1]!), toText(dl[2]!)]] };

    // Leading article number ("1.1 …") → number column
    const text = toText(block.html);
    const num = text.match(/^(\d+(?:\.\d+)*\.?)\s+([\s\S]+)$/);
    return num ? { p: num[2]!, num: num[1]! } : { p: text };
  });

  // Consecutive definition rows form one list.
  return blocks.reduce<LegalBlock[]>((out, block) => {
    const prev = out.at(-1);
    if ("dl" in block && prev && "dl" in prev) prev.dl.push(...block.dl);
    else out.push(block);
    return out;
  }, []);
}

export const getLegalDocuments = cache(async (): Promise<LegalDocument[]> => {
  const parent = await wpGet<WPEntry[]>("pages?slug=legal&status=publish");
  const parentId = parent?.[0]?.id;
  const list = parentId ? await wpList(`pages?parent=${parentId}&orderby=menu_order&order=asc`) : null;
  if (!list) return legalDocuments;

  return list.map((e): LegalDocument => {
    const label = toText(e.title.rendered);
    const base = legalDocuments.find((d) => d.slug === e.slug);
    return {
      slug: e.slug,
      label,
      title: "", // the document's own title is part of the page content in WordPress
      description: base?.description ?? `${label} of ${siteConfig.name}.`,
      blocks: legalBlocks(e.content.rendered),
    };
  });
});

export async function getLegalDocument(slug: string): Promise<LegalDocument | undefined> {
  return (await getLegalDocuments()).find((d) => d.slug === slug);
}

/* ---------------------------------------------------------------------------
 * Footer
 * ------------------------------------------------------------------------- */

export interface FooterContent {
  contact: SiteContent["contact"];
  quote: SiteContent["quote"];
  copyright: string;
  serviceLabels: Record<string, string>;
  legal: { label: string; href?: string }[];
}

export async function getFooterContent(): Promise<FooterContent> {
  const [site, services, docs] = await Promise.all([getSiteContent(), getServices(), getLegalDocuments()]);
  const legal: FooterContent["legal"] = docs.map((d) => ({ label: d.label, href: `/legal/${d.slug}` }));
  // Keep the "Coming soon" placeholder until a privacy page is published.
  if (!docs.some((d) => /privac/i.test(`${d.slug} ${d.label}`))) legal.unshift({ label: "Privacy Policy" });

  return {
    contact: site.contact,
    quote: site.quote,
    copyright: site.copyright,
    serviceLabels: Object.fromEntries(services.map((s) => [s.slug, s.navLabel])),
    legal,
  };
}
