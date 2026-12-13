import { Footer } from "@/components/footer";
import { BlogPostBanner } from "@/components/blog-post-banner";
import type { BlogInline } from "@/lib/blog";
import { getBlogPost, getBlogPosts, getFooterContent } from "@/lib/cms";
import { siteConfig } from "@/lib/config";
import { createMetadata } from "@/lib/metadata";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getBlogPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};

  return createMetadata({
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function renderInline(part: BlogInline, i: number): ReactNode {
  if (typeof part === "string") return part;
  return (
    <Link
      key={i}
      href={part.href}
      className="font-medium text-foreground underline underline-offset-4 decoration-accent hover:decoration-foreground"
    >
      {part.text}
    </Link>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactNode> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <main id="main-content" className="flex-1">
      <BlogPostBanner post={post} />

      <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <Link
          href="/#blog"
          className="mb-8 flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Insights
        </Link>

        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {post.category}
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {post.date ? `${formatDate(post.date)} · ` : ""}
          {post.readTime}
        </p>

        <div className="mt-10">
          {post.body.map((block, i) =>
            typeof block === "object" && "heading" in block ? (
              <h2
                key={i}
                className="mt-12 mb-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              >
                {block.heading}
              </h2>
            ) : (
              <p key={i} className="mb-4 text-base leading-relaxed text-muted-foreground last:mb-0">
                {typeof block === "string" ? block : block.map(renderInline)}
              </p>
            )
          )}
        </div>

        <a
          href={siteConfig.nav.cta.href}
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
        >
          {siteConfig.nav.cta.text}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </article>

      <Footer content={await getFooterContent()} />
    </main>
  );
}
