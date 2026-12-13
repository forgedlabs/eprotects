import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { getBlogPosts, getLegalDocuments, getServices } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;
  const [services, blogPosts, legalDocuments] = await Promise.all([
    getServices(),
    getBlogPosts(),
    getLegalDocuments(),
  ]);

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...services.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      // Only set when a publication date is confirmed.
      ...(post.date ? { lastModified: new Date(post.date) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...legalDocuments.map((doc) => ({
      url: `${baseUrl}/legal/${doc.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
