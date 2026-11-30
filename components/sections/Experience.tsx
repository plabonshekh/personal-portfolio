"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Amp } from "@/components/ui/Amp";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-36 overflow-hidden">
      <div className="section-num">03</div>
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">(03)</span>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              Career
            </h2>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
          </div>
        </AnimatedSection>

        <div>
          {experience.map((item, i) => (
            <AnimatedSection key={`${item.company}-${item.role}`} delay={i * 0.06}>
              <div className="h-px w-full bg-neutral-100 dark:bg-neutral-900" />
              <div className="py-12">
                <div className="flex gap-6 md:gap-10">
                  <span className="text-sm font-mono text-neutral-500 dark:text-neutral-400 w-6 shrink-0 mt-1.5 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-5">
                      <div>
                        <h3 className="font-display text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white leading-tight">
                          <Amp text={item.role} />
                        </h3>
                        <p className="italic text-neutral-500 dark:text-neutral-400 mt-1 text-base">
                          {item.company}
                        </p>
                      </div>
                      <span className="text-sm text-neutral-500 dark:text-neutral-400 shrink-0 md:mt-1.5 tabular-nums">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-[65ch]">
                      {item.description[0]}
                    </p>

                    {item.description.length > 1 && (
                      <details className="group mt-5 max-w-[65ch]">
                        <summary className="cursor-pointer list-none text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
                          <span className="group-open:hidden">+ Show details</span>
                          <span className="hidden group-open:inline">− Hide details</span>
                        </summary>
                        <ul className="mt-4 space-y-2.5">
                          {item.description.slice(1).map((line) => (
                            <li
                              key={line}
                              className="relative pl-5 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400 before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2.5 before:bg-neutral-300 dark:before:bg-neutral-700"
                            >
                              {line}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}

                    {item.metrics && item.metrics.length > 0 && (
                      <div className="mt-8 flex flex-wrap gap-10">
                        {item.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="font-display text-3xl font-black text-neutral-900 dark:text-white tabular-nums">
                              {metric.value}
                            </p>
                            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mt-1.5 max-w-[130px] leading-snug">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
          <div className="h-px w-full bg-neutral-100 dark:bg-neutral-900" />
        </div>
      </div>
    </section>
  );
}
