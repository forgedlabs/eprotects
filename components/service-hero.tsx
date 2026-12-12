"use client";

import type { Service } from "@/lib/services";
import { ArrowRight } from "lucide-react";
import {
  ShieldCheck,
  Boxes,
  PartyPopper,
  Car,
  HardHat,
  ConciergeBell,
  Building2,
  Siren,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { siteConfig } from "@/lib/config";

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

export function ServiceHero({ service }: { service: Service }): ReactNode {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = iconMap[service.icon];

  return (
    <section className="relative mt-2.5 mx-2.5 max-[850px]:mx-0 overflow-hidden rounded-b-4xl max-[850px]:rounded-b-none">
      <div className="relative h-[420px] w-full sm:h-[480px]">
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-navy text-accent">
            <Icon className="h-16 w-16" strokeWidth={1.25} aria-hidden="true" />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={service.image}
            alt=""
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
            // Catch images that failed before hydration attached onError.
            ref={(img) => {
              if (img?.complete && img.naturalWidth === 0) setImageFailed(true);
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-14 text-center sm:pb-20">
          <h1 className="max-w-3xl text-3xl font-medium tracking-tight text-white sm:text-5xl">
            {service.heroTitle}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {service.heroLead}
          </p>
          <a
            href="#quote"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
          >
            {siteConfig.nav.cta.text}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
