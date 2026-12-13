import { Footer } from "@/components/footer";
import { getFooterContent, getLegalDocument, getLegalDocuments } from "@/lib/cms";
import type { LegalBlock } from "@/lib/legal";
import { createMetadata } from "@/lib/metadata";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getLegalDocuments()).map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getLegalDocument(slug);
  if (!doc) return {};

  return createMetadata({
    title: doc.label,
    description: doc.description,
    path: `/legal/${doc.slug}`,
  });
}

function renderBlock(block: LegalBlock, i: number): ReactNode {
  if ("h2" in block) {
    return (
      <h2 key={i} className="mt-12 mb-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {block.h2}
      </h2>
    );
  }
  if ("h3" in block) {
    return (
      <h3 key={i} className="mt-8 mb-3 text-base font-semibold text-foreground">
        {block.h3}
      </h3>
    );
  }
  if ("dl" in block) {
    return (
      <dl key={i} className="mb-4 space-y-3">
        {block.dl.map(([term, definition]) => (
          <div key={term} className="sm:flex sm:gap-4">
            <dt className="shrink-0 font-medium text-foreground sm:w-36">{term}</dt>
            <dd className="text-muted-foreground">{definition}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if ("ul" in block) {
    return (
      <ul key={i} className="mb-4 list-disc space-y-2 pl-14 text-muted-foreground marker:text-foreground/40">
        {block.ul.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p key={i} className="mb-4 flex gap-4 whitespace-pre-line text-muted-foreground">
      {block.num && <span className="w-10 shrink-0 font-medium text-foreground">{block.num}</span>}
      <span>{block.p}</span>
    </p>
  );
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactNode> {
  const { slug } = await params;
  const doc = await getLegalDocument(slug);
  if (!doc) notFound();

  return (
    <main id="main-content" className="flex-1">
      <article className="mx-auto max-w-3xl px-6 pt-36 pb-16 sm:pb-20">
        <Link
          href="/"
          className="mb-8 flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to home
        </Link>

        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Legal</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{doc.label}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          This document is available in Dutch only.
        </p>

        {/* Document text is Dutch; mark it so screen readers and translators handle it correctly */}
        <div lang="nl" className="mt-10 text-base leading-relaxed">
          {doc.title && <p className="mb-6 text-lg font-semibold text-foreground">{doc.title}</p>}
          {doc.blocks.map(renderBlock)}
        </div>
      </article>

      <Footer content={await getFooterContent()} />
    </main>
  );
}
