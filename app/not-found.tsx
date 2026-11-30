import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { personalInfo } from "@/data/personalInfo";

export const metadata: Metadata = {
  title: `Page not found | ${personalInfo.name}`,
};

export default function NotFound() {
  return (
    <section className="min-h-[80vh] bg-white dark:bg-neutral-950 pt-36 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-display text-7xl font-black text-neutral-900 dark:text-white tabular-nums md:text-8xl">
          404
        </p>
        <h1 className="mt-6 font-display text-3xl font-black text-neutral-900 dark:text-white leading-tight md:text-4xl text-balance">
          This page doesn&apos;t exist, <span className="italic font-normal">or it moved.</span>
        </h1>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-[55ch]">
          The case studies are probably what you were after.
        </p>

        <ul className="mt-10 border-t border-neutral-200 dark:border-neutral-800">
          {caseStudies.map((cs) => (
            <li key={cs.slug} className="border-b border-neutral-200 dark:border-neutral-800">
              <Link
                href={`/case-studies/${cs.slug}`}
                className="block py-5 font-display text-xl font-bold text-neutral-900 dark:text-white hover:underline underline-offset-4 decoration-2"
              >
                {cs.title}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white group"
        >
          <ArrowLeft size={14} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform" />
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
