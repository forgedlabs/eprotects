/**
 * ============================================================================
 * BLOG DATA (placeholder)
 * ============================================================================
 *
 * Structural scaffolding only — every field below is placeholder/lorem
 * content, clearly marked. Replace with real articles before launch; the
 * grid (components/blog-grid.tsx) and post template
 * (app/blog/[slug]/page.tsx) will render whatever's here without further
 * code changes once real posts are swapped in.
 */

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string; // ISO date, placeholder
  readTime: string;
  image: string; // /public/images/blog/<slug>.jpg — doesn't exist yet, falls back to an icon panel
  body: string[]; // paragraphs, placeholder lorem
}

export const blogPosts: BlogPost[] = [
  {
    slug: "placeholder-post-1",
    category: "[PLACEHOLDER CATEGORY]",
    title: "[PLACEHOLDER] Article Title Goes Here",
    excerpt:
      "[PLACEHOLDER EXCERPT] Lorem ipsum dolor sit amet, consectetur adipiscing elit — replace with a real one- or two-sentence summary once the article exists.",
    date: "2026-01-01",
    readTime: "5 min read",
    image: "/images/blog/placeholder-post-1.jpg",
    body: [
      "[PLACEHOLDER BODY] Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    ],
  },
  {
    slug: "placeholder-post-2",
    category: "[PLACEHOLDER CATEGORY]",
    title: "[PLACEHOLDER] Second Article Title",
    excerpt:
      "[PLACEHOLDER EXCERPT] Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    date: "2026-01-01",
    readTime: "4 min read",
    image: "/images/blog/placeholder-post-2.jpg",
    body: [
      "[PLACEHOLDER BODY] Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    ],
  },
  {
    slug: "placeholder-post-3",
    category: "[PLACEHOLDER CATEGORY]",
    title: "[PLACEHOLDER] Third Article Title",
    excerpt:
      "[PLACEHOLDER EXCERPT] Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
    date: "2026-01-01",
    readTime: "6 min read",
    image: "/images/blog/placeholder-post-3.jpg",
    body: [
      "[PLACEHOLDER BODY] Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.",
    ],
  },
  {
    slug: "placeholder-post-4",
    category: "[PLACEHOLDER CATEGORY]",
    title: "[PLACEHOLDER] Fourth Article Title",
    excerpt:
      "[PLACEHOLDER EXCERPT] At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.",
    date: "2026-01-01",
    readTime: "3 min read",
    image: "/images/blog/placeholder-post-4.jpg",
    body: [
      "[PLACEHOLDER BODY] At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
      "Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
