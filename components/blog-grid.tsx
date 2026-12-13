"use client";

import { blogPosts as defaultPosts, type BlogPost } from "@/lib/blog";
import { motion, type Transition } from "motion/react";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { useState, type ReactNode } from "react";

const EASE = [0.23, 1, 0.32, 1] as const;

const getCardTransition = (delay = 0): Transition => ({
  duration: 0.7,
  ease: EASE,
  delay,
});

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Renders the post image when it exists at /public/images/blog/<slug>.jpg.
 * Falls back to an icon-forward panel (no broken-image state) until real
 * photography/graphics are supplied — see lib/blog.ts.
 */
function BlogCardMedia({ post }: { post: BlogPost }): ReactNode {
  const [imageFailed, setImageFailed] = useState(false);
  // Alternate gold/navy panels; icon uses the opposite brand colour so it stays visible.
  const tone = post.slug.length % 2 === 0 ? "bg-accent text-navy" : "bg-navy text-accent";

  if (imageFailed) {
    return (
      <div className={`flex h-full w-full items-center justify-center ${tone}`}>
        <Newspaper className="h-10 w-10" strokeWidth={1.5} aria-hidden="true" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={post.image}
      alt=""
      className="h-full w-full object-cover"
      loading="lazy"
      onError={() => setImageFailed(true)}
      // Catch images that failed before hydration attached onError.
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setImageFailed(true);
      }}
    />
  );
}

function BlogCard({ post, delay }: { post: BlogPost; delay: number }): ReactNode {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={getCardTransition(delay)}
      className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
    >
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-frame transition-shadow duration-300 hover:shadow-lg"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <BlogCardMedia post={post} />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {post.category}
          </span>
          <h3 className="mt-2 text-base font-medium leading-snug text-foreground">
            {post.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {post.date ? `${formatDate(post.date)} · ` : ""}
              {post.readTime}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-foreground transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function BlogGrid({ posts = defaultPosts }: { posts?: BlogPost[] }): ReactNode {
  return (
    <section id="blog" className="w-full scroll-mt-24 bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12 text-center sm:mb-16"
        >
          <span className="text-sm font-medium text-muted-foreground">Insights</span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            From the eProtects team
          </h2>
        </motion.div>

        {/* Flex rather than grid so a short last row (or a single post) stays centred */}
        <div className="flex flex-wrap justify-center gap-5">
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} delay={index * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
