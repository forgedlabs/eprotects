"use client";

import { services as defaultServices, type Service } from "@/lib/services";
import { motion, type Transition } from "motion/react";
import Link from "next/link";
import {
  ShieldCheck,
  Boxes,
  PartyPopper,
  Car,
  HardHat,
  ConciergeBell,
  Building2,
  Siren,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";

const EASE = [0.23, 1, 0.32, 1] as const;

const iconMap: Record<Service["icon"], LucideIcon> = {
  ShieldCheck,
  Boxes,
  PartyPopper,
  Car,
  HardHat,
  ConciergeBell,
  Building2,
  Siren,
};

const getCardTransition = (delay = 0): Transition => ({
  duration: 0.7,
  ease: EASE,
  delay,
});

/**
 * Renders the service photo when it exists at /public/images/services/<slug>.jpg.
 * Falls back to an icon-forward panel (no broken-image state) until real
 * photography is supplied — see lib/services.ts.
 */
function ServiceCardMedia({ service }: { service: Service }): ReactNode {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = iconMap[service.icon];
  // Alternate gold/navy panels; icon uses the opposite brand colour so it stays visible.
  const tone = service.slug.length % 2 === 0 ? "bg-accent text-navy" : "bg-navy text-accent";

  if (imageFailed) {
    return (
      <div className={`flex h-full w-full items-center justify-center ${tone}`}>
        <Icon className="h-10 w-10" strokeWidth={1.5} aria-hidden="true" />
      </div>
    );
  }

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={service.image}
        alt=""
        className="h-full w-full object-cover"
        loading="lazy"
        onError={() => setImageFailed(true)}
        // Catch images that failed before hydration attached onError.
        ref={(img) => {
          if (img?.complete && img.naturalWidth === 0) setImageFailed(true);
        }}
      />
      <div
        className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-navy text-accent"
        aria-hidden="true"
      >
        <Icon className="h-4 w-4" strokeWidth={2} />
      </div>
    </>
  );
}

function ServiceCard({ service, delay }: { service: Service; delay: number }): ReactNode {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={getCardTransition(delay)}
    >
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-frame transition-shadow duration-300 hover:shadow-lg"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <ServiceCardMedia service={service} />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-base font-medium leading-snug text-foreground">
            {service.navLabel}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {service.teaser}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
            Learn more
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function ServicesGrid({ services = defaultServices }: { services?: Service[] }): ReactNode {
  return (
    <section id="services" className="w-full scroll-mt-24 bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12 text-center sm:mb-16"
        >
          <span className="text-sm font-medium text-muted-foreground">What We Do</span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Eight services. One operational standard.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} delay={(index % 4) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
