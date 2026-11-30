"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Amp } from "@/components/ui/Amp";

const items = [
  {
    num: "01",
    title: "Co-Founding & Entrepreneurship",
    body: "Started as the founding engineer at Rokkhi: built the backend, APIs, mobile app and coding standards, then moved into product and led the engineering, marketing and sales squad. Raised $0.3M from UK, Australian and local investors, grew engagement 60%, held NPS 60+, and cut operating costs by $200K a year.",
  },
  {
    num: "02",
    title: "Cross-functional Leadership",
    body: "Led 25 people in 6 cross-functional teams on 3 product tracks at ArchiConnect, all on time and under budget. At Penta Global, ran the ERP rollout for the Anti-Corruption Commission of Bangladesh across 47 offices, from gap analysis and SRS through training, go-live and post-launch support.",
  },
  {
    num: "03",
    title: "National-Scale Governance",
    body: "Took ownership of Bangladesh's national digital infrastructure: the Election Management System (1M+ downloads in 30 days, zero downtime under peak load) and BDRIS, the national digital ID (20% faster release cycle). Government scale demands a different kind of product discipline.",
  },
  {
    num: "04",
    title: "Social Impact & Field Research",
    body: "Built the Gorjon app solo for Plan International: database, backend and mobile, from design to release. Ran field research in 10 underserved communities and turned the findings straight into shipped features. No intermediary, no handoff.",
  },
  {
    num: "05",
    title: "Leading PM Teams",
    body: "Led the product management department at Penta Global and lead it now at Inument Solutions. Mentored 10 PMs on roadmap thinking, PRD and SRS reviews, stakeholder communication and prioritisation. Good PMs make other PMs better. That's the multiplier.",
  },
  {
    num: "06",
    title: "Business Consultancy",
    body: "Advised two online businesses on strategy, marketing and startup culture: a food and bakery brand and a fashion label specialising in inclusive sizing. Helped them build business plans, define growth levers, and think like operators, not just sellers.",
  },
];

const stats = [
  { value: "25",  label: "People in the\nlargest team led" },
  { value: "10",  label: "PMs\nmentored" },
  { value: "50+", label: "User & stakeholder\ninterviews run" },
  { value: "10", label: "Communities\nfield-researched" },
  { value: "3",   label: "Startups\nfounded or advised" },
  { value: "8+",  label: "Years across\nengineering & product" },
];

export function BeyondPM() {
  return (
    <section id="beyond" className="relative py-24 md:py-36 overflow-hidden">
      <div className="section-num">04</div>
      <div className="relative z-10 mx-auto max-w-6xl px-6">

        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">(04)</span>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              Leadership
            </p>
            <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-6" delay={0.05}>
          <h2 className="font-display text-4xl font-black text-neutral-900 dark:text-white md:text-5xl lg:text-6xl leading-tight max-w-3xl">
            I don&apos;t just ship products.
            <br />
            I build the <span className="italic font-normal">teams, systems,</span>
            <br />
            and companies behind them.
          </h2>
        </AnimatedSection>

        <AnimatedSection className="mb-16" delay={0.1}>
          <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-2xl text-lg">
            From co-founding a startup and raising investment, to running national
            digital infrastructure and doing field research in underserved communities,
            my work has never fit neatly inside a job description.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {items.map((item, i) => (
            <AnimatedSection key={item.num} delay={i * 0.07}>
              <div className="border-t border-neutral-100 dark:border-neutral-900 py-8 md:pr-16">
                <div className="flex gap-5">
                  <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-1 shrink-0 tabular-nums">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-neutral-900 dark:text-white text-lg mb-3">
                      <Amp text={item.title} />
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2}>
          <div className="border-t border-neutral-100 dark:border-neutral-900 pt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl font-black text-neutral-900 dark:text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mt-1.5 leading-snug whitespace-pre-line">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
