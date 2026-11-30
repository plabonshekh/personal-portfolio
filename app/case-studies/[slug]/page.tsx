import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { personalInfo } from "@/data/personalInfo";
import { getCaseStudy } from "@/lib/getCaseStudy";
import { cn } from "@/lib/utils";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const cs = getCaseStudy(params.slug);
  if (!cs) return { title: "Not Found" };
  const title = `${cs.title} | ${personalInfo.name}`;
  return {
    title,
    description: cs.tagline,
    // Setting openGraph/twitter here replaces the root values, so the
    // site-wide share image has to be listed again.
    openGraph: { title, description: cs.tagline, type: "article", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description: cs.tagline, images: ["/opengraph-image"] },
  };
}

const metricCols: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

export default function CaseStudyPage({ params }: PageProps) {
  const cs = getCaseStudy(params.slug);
  if (!cs) notFound();

  const index = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="min-h-screen bg-white dark:bg-neutral-950 pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft size={14} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform" />
          All case studies
        </Link>

        {/* Header */}
        <header>
          <h1 className="font-display text-4xl font-black text-neutral-900 dark:text-white leading-[1.1] tracking-tight mb-6 md:text-5xl text-balance">
            {cs.title}
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed mb-10">
            {cs.tagline}
          </p>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-neutral-200 dark:border-neutral-800 pt-6">
            {[
              ["Company", cs.company],
              ["Role", cs.role],
              ["Timeline", cs.timeline],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500">{term}</dt>
                <dd className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Metrics */}
        <section
          aria-label="Key results"
          className={cn(
            "mt-12 grid grid-cols-1 gap-px bg-neutral-200 dark:bg-neutral-800 border-y border-neutral-200 dark:border-neutral-800",
            metricCols[cs.metrics.length] ?? "sm:grid-cols-3"
          )}
        >
          {cs.metrics.map((m) => (
            <div key={m.label} className="bg-white dark:bg-neutral-950 py-6 sm:px-6 sm:first:pl-0">
              <p className="font-display text-4xl font-black text-neutral-900 dark:text-white tabular-nums">
                {m.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">{m.label}</p>
              <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">{m.context}</p>
              {m.method && (
                <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                  Measured: {m.method}
                </p>
              )}
            </div>
          ))}
        </section>

        {/* Body */}
        <div className="mt-16 space-y-14">
          {cs.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                {section.heading}
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 max-w-[65ch]">
                {section.body.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
              {section.imageUrl && (
                <figure className="mt-8 relative aspect-[16/10] overflow-hidden border border-neutral-200 dark:border-neutral-800">
                  <Image
                    src={section.imageUrl}
                    alt={section.imageAlt ?? ""}
                    fill
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="object-cover"
                  />
                </figure>
              )}
              {section.aside && (
                <div className="mt-6 border border-neutral-300 dark:border-neutral-700 px-5 py-4 max-w-[65ch]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    {section.aside.label}
                  </p>
                  <p className="mt-1.5 text-base text-neutral-900 dark:text-neutral-100">
                    {section.aside.body}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Next case study */}
        {next.slug !== cs.slug && (
          <Link
            href={`/case-studies/${next.slug}`}
            className="group mt-24 block border-t border-neutral-900 dark:border-white pt-8"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Next case study
            </p>
            <div className="mt-3 flex items-start justify-between gap-6">
              <p className="font-display text-3xl font-black text-neutral-900 dark:text-white leading-tight group-hover:underline underline-offset-4 decoration-2 md:text-4xl text-balance">
                {next.title}
              </p>
              <ArrowRight
                size={28}
                aria-hidden="true"
                className="mt-1 shrink-0 text-neutral-900 dark:text-white group-hover:translate-x-1 transition-transform"
              />
            </div>
            <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-[65ch]">
              {next.tagline}
            </p>
          </Link>
        )}
      </div>

      {/* Contact */}
      <aside data-band="dark" className="mt-24 bg-neutral-950 dark:bg-neutral-900">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <p className="font-display text-3xl font-black text-white leading-tight md:text-4xl">
            Want the detail behind this work?
          </p>
          <p className="mt-3 text-neutral-400 max-w-[55ch]">
            I&apos;m happy to walk through the decisions, the data and what I&apos;d change.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center bg-white text-neutral-950 px-6 py-3 rounded-full text-sm font-semibold hover:bg-neutral-200 transition-colors"
            >
              {personalInfo.email}
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center border border-neutral-700 text-neutral-200 px-6 py-3 rounded-full text-sm font-semibold hover:bg-neutral-900 hover:border-neutral-500 transition-colors"
            >
              View resume
            </Link>
          </div>
        </div>
      </aside>
    </article>
  );
}
