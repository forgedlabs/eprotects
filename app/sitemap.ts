import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { services } from "@/lib/services";
import { blogPosts } from "@/lib/blog";
import { legalDocuments } from "@/lib/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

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
