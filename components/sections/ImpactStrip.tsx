"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

const stats = [
  { value: "1M+",   keyword: "Downloads", description: "Election Management System app, first 30 days" },
  { value: "80%",   keyword: "MoM growth", description: "ArchiConnect revenue, 3 months in a row" },
  { value: "+42%",  keyword: "Installs",  description: "Gratify, my second month at Inument" },
  { value: "$200K", keyword: "Saved",     description: "Rokkhi annual operating costs" },
];

export function ImpactStrip() {
  return (
    <section data-band="dark" className="relative bg-neutral-950 overflow-hidden">
      <div className="section-num-dark">01</div>
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24 pb-8 md:pt-36 md:pb-12">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono text-neutral-400">(01)</span>
          <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-400">
            Impact in Numbers
          </h2>
          <div className="flex-1 h-px bg-neutral-800" />
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-14 md:grid-cols-4">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.keyword} delay={i * 0.08}>
              <p className="font-display text-5xl font-black text-white md:text-6xl tabular-nums">
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-semibold text-neutral-300 uppercase tracking-widest">
                {stat.keyword}
              </p>
              <p className="mt-2 text-sm text-neutral-400 leading-snug max-w-[200px]">
                {stat.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
