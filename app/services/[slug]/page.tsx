import { Footer } from "@/components/footer";
import { ServiceHero } from "@/components/service-hero";
import { getFooterContent, getService, getServices } from "@/lib/cms";
import { siteConfig } from "@/lib/config";
import { createMetadata } from "@/lib/metadata";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getServices()).map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return {};

  // seoTitle already includes the brand, so bypass the root "%s | eProtects" template.
  return {
    ...createMetadata({
      title: service.seoTitle,
      description: service.metaDescription,
      path: `/services/${service.slug}`,
    }),
    title: { absolute: service.seoTitle },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactNode> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const all = await getServices();
  const related = service.relatedSlugs
    .map((s) => all.find((x) => x.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <main id="main-content" className="flex-1">
      <ServiceHero service={service} />

      <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        {service.sections.map((section, sectionIndex) => (
          <section key={sectionIndex} className="mb-12 last:mb-0">
            {section.heading && (
              <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {section.heading}
              </h2>
            )}
            {section.body.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="mb-4 text-base leading-relaxed text-muted-foreground last:mb-0"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>

      <section className="px-6 pb-16 sm:pb-20">
        <div className="mx-auto max-w-3xl rounded-3xl bg-card-primary p-8 text-center sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
            {service.ctaHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-card-foreground-muted">
            {service.ctaBody}
          </p>
          <a
            href="#quote"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            {siteConfig.nav.cta.text}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {related.length > 0 && (
        <section className="px-6 pb-20 sm:pb-28">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-6 text-sm font-medium text-muted-foreground">
              Related Services
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-border bg-frame p-5 transition-shadow hover:shadow-lg"
                >
                  <span className="text-sm font-medium text-foreground">
                    {r.navLabel}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer content={await getFooterContent()} />
    </main>
  );
}
