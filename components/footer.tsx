"use client";

import { footerConfig, quoteFormConfig, siteConfig } from "@/lib/config";
import type { FooterContent } from "@/lib/cms";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type FormEvent, type ReactNode } from "react";

function buildMailtoHref(formData: FormData, email: string): string {
  const get = (key: string) => (formData.get(key) as string)?.trim() || "—";

  const subject = `Quote request from ${get("name")}${
    get("company") !== "—" ? ` (${get("company")})` : ""
  }`;

  const body = [
    `Name: ${get("name")}`,
    `Company: ${get("company")}`,
    `Email: ${get("email")}`,
    `Phone: ${get("phone")}`,
    `Location: ${get("location")}`,
    `Service required: ${get("service")}`,
    `Required start date: ${get("startDate")}`,
    "",
    "Message:",
    get("message"),
  ].join("\n");

  return `mailto:${email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

function LargeLink({
  href,
  children,
  internal,
}: {
  href: string;
  children: ReactNode;
  internal?: boolean;
}): ReactNode {
  const className =
    "text-xl sm:text-2xl font-medium tracking-tight text-neutral-900 hover:text-neutral-900/70 transition-colors break-words";

  if (internal) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactNode {
  return (
    <div className="flex flex-col space-y-5">
      <h3 className="text-xs font-medium tracking-wide text-neutral-900/50 uppercase">
        {title}
      </h3>
      <ul className="flex flex-col space-y-3">{children}</ul>
    </div>
  );
}

export function Footer({ content }: { content: FooterContent }): ReactNode {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    window.location.href = buildMailtoHref(formData, content.contact.email);
  };

  return (
    <footer className="relative mt-24 mx-2.5 max-[850px]:mx-0">
      <div className="relative">
        {/* Gold panel background — starts partway down the quote card and grows with the content */}
        <div className="absolute inset-x-0 top-38 bottom-0 bg-accent rounded-t-[3rem]" aria-hidden="true" />

        <div className="relative w-full max-w-5xl mx-auto">
          <div
            id={quoteFormConfig.id}
            className="relative w-full rounded-3xl overflow-hidden shadow-2xl/15 scroll-mt-24"
          >
            <div
              className="absolute inset-0 bg-center bg-no-repeat brightness-150 blur scale-125"
              style={{ backgroundImage: "url(/hero-lobby.webp)", backgroundSize: "150%" }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center px-6 py-16 max-[850px]:px-4 max-[850px]:py-10">
              <div className="text-center max-w-2xl mb-10">
                <h2 className="text-5xl max-[850px]:text-3xl text-black font-medium tracking-tight mb-4">
                  {content.quote.title}
                </h2>
                <p className="text-black/70 text-base max-[850px]:text-sm">
                  {content.quote.description}
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="w-full max-w-2xl bg-background rounded-2xl p-6 sm:p-8 shadow-lg"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-sm font-medium text-foreground mb-1.5">
                      Name
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-company" className="block text-sm font-medium text-foreground mb-1.5">
                      Company
                    </label>
                    <input
                      id="quote-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-email" className="block text-sm font-medium text-foreground mb-1.5">
                      Email
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className="block text-sm font-medium text-foreground mb-1.5">
                      Phone
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-location" className="block text-sm font-medium text-foreground mb-1.5">
                      Location
                    </label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      autoComplete="address-level2"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-service" className="block text-sm font-medium text-foreground mb-1.5">
                      Service Required
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      required
                      defaultValue=""
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {quoteFormConfig.services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="quote-start-date" className="block text-sm font-medium text-foreground mb-1.5">
                      Required Start Date
                    </label>
                    <input
                      id="quote-start-date"
                      name="startDate"
                      type="date"
                      className="w-full sm:w-1/2 px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="quote-message" className="block text-sm font-medium text-foreground mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="quote-message"
                      name="message"
                      rows={4}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-border bg-frame text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full flex items-center justify-center gap-2 px-5 py-3 bg-foreground hover:bg-foreground/90 text-background rounded-lg text-sm font-medium transition-colors"
                >
                  {quoteFormConfig.submitLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <p className="mt-3 text-xs text-muted-foreground text-center">
                  Opens your email app with this request pre-filled, addressed to {content.contact.email}.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Row 1 — gold panel, large categorized links (matches brand accent already used elsewhere) */}
        <div className="relative pt-20 pb-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center gap-2 select-none mb-14">
              <Image
                src="/eprotects-logo-horizontal-blue.svg"
                alt={siteConfig.name}
                width={160}
                height={28}
                className="h-6 w-auto"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-12">
              <FooterColumn title="Menu">
                {footerConfig.menu.map((link) => (
                  <li key={link.label}>
                    <LargeLink href={link.href}>{link.label}</LargeLink>
                  </li>
                ))}
              </FooterColumn>

              {footerConfig.serviceCategories.map((category) => (
                <FooterColumn key={category.title} title={category.title}>
                  {category.slugs.map((slug) => {
                    const label = content.serviceLabels[slug];
                    if (!label) return null;
                    return (
                      <li key={slug}>
                        <LargeLink href={`/services/${slug}`} internal>
                          {label}
                        </LargeLink>
                      </li>
                    );
                  })}
                </FooterColumn>
              ))}

              <div className="flex flex-col space-y-5">
                <h3 className="text-xs font-medium tracking-wide text-neutral-900/50 uppercase">
                  Connect
                </h3>
                <div className="flex flex-col space-y-3">
                  <LargeLink href={`mailto:${content.contact.email}`}>
                    {/* Allow a line break after "@" instead of mid-word on narrow screens */}
                    {content.contact.email.split("@")[0]}@<wbr />
                    {content.contact.email.split("@")[1]}
                  </LargeLink>
                  <LargeLink href={content.contact.phoneHref}>
                    {content.contact.phone}
                  </LargeLink>
                  <p className="text-sm text-neutral-900/60 pt-1 leading-relaxed">
                    {content.contact.address}
                    <br />
                    {content.contact.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 — navy bar, logo mark + copyright + legal (mirrors the reference's dark second row) */}
      <div className="bg-navy rounded-b-[3rem] px-6 py-8">
        <div className="max-w-5xl mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-white/60">{content.copyright}</span>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {content.legal.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ) : (
                <span
                  key={link.label}
                  className="text-sm text-white/40 cursor-not-allowed"
                  title="Coming soon"
                >
                  {link.label} <span className="text-xs">(Coming soon)</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
