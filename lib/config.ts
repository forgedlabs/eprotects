/**
 * ============================================================================
 * SITE CONFIGURATION
 * ============================================================================
 *
 * Single source of truth for all site content, copy, and settings. Every
 * component imports its text/arrays from here. This also makes it easier to
 * later swap this static content for data fetched from WordPress.
 */

export const siteConfig = {
  // Brand
  name: "eProtects",
  tagline: "Security Beyond Expectations",
  description:
    "eProtects provides licensed, professionally trained security personnel — guarding, mobile patrols, and event security — for businesses that need accountable protection with a direct line to leadership, not layers of regional management.",

  // URLs — placeholder domain, swap for the real one before launch.
  url: "https://eprotects.com",

  // Navigation
  nav: {
    cta: {
      text: "Request a Quote",
      href: "#quote",
    },
  },

  // Contact
  contact: {
    phone: "+31 6 16762019",
    phoneHref: "tel:+31616762019",
    email: "info@eprotects.com",
    address: "Hessenbergweg 8, 1101 BT Amsterdam",
    hours: "Mon–Fri, 10:00–18:00",
  },
};

export const heroConfig = {
  headline: {
    line1: "Professional Security",
    line2Prefix: "You Can Actually",
    accent: "Rely On",
  },
  subheadline:
    "Licensed, trained guards deployed across every industry we serve — assessed, staffed, and managed end to end, with a direct line to your account manager.",
  cta: {
    text: "Request a Quote",
    href: "#quote",
  },
};

export const howItWorksConfig = {
  title: "How it works",
  description:
    "A condensed, three-step version of our process — assessment, planning, and deployment.",
  cta: {
    text: "Request a Quote",
    href: "#quote",
  },
  steps: [
    {
      title: "Tell Us What You Need",
      description:
        "We assess your risks, traffic patterns, and requirements before proposing anything.",
    },
    {
      title: "We Build Your Plan",
      description:
        "A tailored staffing and protocol plan built for your specific site, not a template.",
    },
    {
      title: "We Deploy & Stay in Touch",
      description:
        "Officers deploy with a direct line to your account manager for as long as the contract runs.",
    },
  ],
};

export const quoteCtaConfig = {
  title: "Every engagement is quoted to the site.",
  description: "Tell us what you need and we'll build a plan.",
  cta: {
    text: "Request a Quote",
    href: "#quote",
  },
};

export const faqConfig = {
  title: "Everything you need to know",
  description: "Can't find the answer you're looking for? Reach out!",
  cta: {
    text: "Request a Quote",
    href: "#quote",
  },
  items: [
    {
      question: "What services does eProtects provide?",
      answer:
        "Security guarding, object security, event security, mobile patrols, construction site security, reception/hospitality security, corporate security, and temporary security solutions.",
    },
    {
      question: "Where is eProtects based, and what areas do you serve?",
      answer:
        "eProtects is based in Amsterdam, at Hessenbergweg 8, 1101 BT Amsterdam. We're finalizing the full list of service areas — contact us directly to confirm coverage for your location.",
    },
    {
      question: "How do I get a quote?",
      answer:
        "Use the Request a Quote form on this page, call +31 6 16762019, or email info@eprotects.com.",
    },
    {
      question: "What are your office hours?",
      answer:
        "Our office is open Mon–Fri, 10:00–18:00. Field coverage for active contracts, such as overnight patrols or guarding, may extend beyond these hours — contact us to confirm coverage for your specific deployment.",
    },
    {
      question: "How quickly can you deploy?",
      answer:
        "Deployment timelines depend on the scope and complexity of your site. Contact us for a timeline specific to your requirements.",
    },
    {
      question: "Are your officers licensed and insured?",
      answer:
        "Licensing and insurance details are being finalized for publication — contact us directly to confirm current credentials before signing a contract.",
    },
  ],
};

export const footerConfig = {
  menu: [
    { label: "Services", href: "/#services" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Insights", href: "/#blog" },
    { label: "FAQ", href: "/#faq" },
    { label: "Request a Quote", href: "#quote" },
  ],
  serviceCategories: [
    {
      title: "Facility & Site Security",
      slugs: [
        "security-guarding",
        "object-security",
        "construction-site-security",
        "mobile-patrols",
      ],
    },
    {
      title: "People & Events",
      slugs: [
        "event-security",
        "reception-hospitality-security",
        "corporate-security",
        "temporary-security-solutions",
      ],
    },
  ],
  legal: [
    { label: "Privacy Policy", comingSoon: true },
    { label: "Terms", comingSoon: true },
  ],
  copyright: "© 2026 eProtects. All rights reserved.",
};

export const quoteFormConfig = {
  id: "quote",
  title: "Request a Quote",
  description:
    "Every engagement is quoted to the site. Tell us what you need and we'll build a plan.",
  services: [
    "Security guarding",
    "Object security",
    "Event security",
    "Mobile patrols",
    "Construction site security",
    "Reception/hospitality security",
    "Corporate security",
    "Temporary security solutions",
  ],
  submitLabel: "Send Request",
};

/**
 * ============================================================================
 * FEATURE FLAGS
 * ============================================================================
 *
 * Toggle features on/off without touching component code.
 */

export const features = {
  smoothScroll: true,
  parallaxHero: true,
  blurInHeadline: true,
};

/**
 * ============================================================================
 * THEME CONFIGURATION
 * ============================================================================
 *
 * Colors are defined in globals.css using CSS custom properties.
 * This config controls which theme features are enabled.
 */

export const themeConfig = {
  defaultTheme: "system" as "light" | "dark" | "system",
  enableSystemTheme: true,
};
