import { BlurInHeadline } from "@/components/blur-in-headline";
import { FAQ } from "@/components/faq";
import { ServicesGrid } from "@/components/services-grid";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { BlogGrid } from "@/components/blog-grid";
import { getBlogPosts, getFaqItems, getFooterContent, getServices, getSiteContent } from "@/lib/cms";
import { siteConfig } from "@/lib/config";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

export default async function HomePage(): Promise<ReactNode> {
  const [site, services, posts, faqItems, footer] = await Promise.all([
    getSiteContent(),
    getServices(),
    getBlogPosts(),
    getFaqItems(),
    getFooterContent(),
  ]);

  return (
    <main id="main-content" className="flex-1">
      <Hero hero={site.hero} />
      <BlurInHeadline />
      <ServicesGrid services={services} />
      <HowItWorks content={site.howItWorks} />
      <BlogGrid posts={posts} />
      <FAQ title={site.faq.title} description={site.faq.description} items={faqItems} />
      <Footer content={footer} />
    </main>
  );
}
