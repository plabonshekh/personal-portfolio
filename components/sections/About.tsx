"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function About() {
  return (
    <section id="about" className="relative bg-neutral-950 py-24 md:py-36 overflow-hidden">
      <div className="section-num-dark">07</div>
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-neutral-600">(07)</span>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
              About
            </p>
            <div className="flex-1 h-px bg-neutral-800" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left */}
          <div className="lg:col-span-4">
            <AnimatedSection>
              <h2 className="font-display text-4xl font-black text-white md:text-5xl leading-tight">
                Engineer
                <br />
                turned
                <br />
                <span className="italic font-normal">Product Lead.</span>
              </h2>

              <div className="mt-8 relative w-48 aspect-[3/4] overflow-hidden border border-neutral-800">
                <Image
                  src="/images/plabon.jpeg"
                  alt="Plabon Shekh"
                  fill
                  className="object-cover object-top grayscale"
                />
              </div>
            </AnimatedSection>
          </div>

          {/* Right */}
          <AnimatedSection className="lg:col-span-8" delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-neutral-400 max-w-2xl">
              <p>
                I started as a founding engineer. I built backends, APIs and mobile apps,
                and learned how products actually get built, from the inside. That instinct
                never left. It became the lens through which I do product.
              </p>
              <p>
                Eight years in, that foundation is the edge. Architecture, APIs,
                integrations and data flows are familiar ground, so I work through
                trade-offs with engineers in their language and catch risk before it
                becomes a product problem. On the business side I own positioning,
                pricing and the numbers. And{" "}
                <strong className="text-white">AI tools</strong> are part of my daily
                product work, from analysis to the 4 AI agents I built to automate
                routine work.
              </p>
              <p>
                That path led me through{" "}
                <strong className="text-white">enterprise ERP</strong> across 47 offices,{" "}
                <strong className="text-white">national-scale GovTech</strong> (Bangladesh&apos;s Election System, BDRIS),{" "}
                <strong className="text-white">AI/ML platforms</strong> (Voxcruit, CDR Analytics),{" "}
                <strong className="text-white">B2B SaaS marketplaces</strong>, a
                co-founded startup, and now{" "}
                <strong className="text-white">self-serve Shopify apps</strong> at Inument
                Solutions. Each one a different kind of hard.
              </p>
              <div className="space-y-3 text-base">
                <div>
                  <span className="text-neutral-400 uppercase tracking-widest text-xs font-semibold">Education</span>
                  <p className="mt-1 text-neutral-400">Computer Science &amp; Engineering, University of Dhaka.</p>
                  <p className="text-neutral-400">BBA in Entrepreneurship, Daffodil International University.</p>
                </div>
                <div>
                  <span className="text-neutral-400 uppercase tracking-widest text-xs font-semibold">Awards</span>
                  <p className="mt-1 text-neutral-400">BASIS National ICT Award · ICT Division Entrepreneur of the Year, 2019.</p>
                </div>
              </div>
              <p className="text-base text-neutral-500">
                <span className="text-neutral-400 uppercase tracking-widest text-xs font-semibold">Certifications</span>{" "}
                AI Generalist (Outskill) · Google Data Analytics (Coursera) · Python Essentials for Data Science (edX) · Digital Product Management (Ostad) · Agile Methodology for Startups · Product Management Career Program (HDNB)
              </p>
            </div>

            <blockquote className="mt-10 border-l-2 border-neutral-700 pl-6">
              <p className="text-neutral-300 text-lg font-medium italic leading-relaxed">
                &ldquo;The best products aren&apos;t built by shipping features.
                They&apos;re built by understanding the problem so well that
                the right solution becomes obvious.&rdquo;
              </p>
            </blockquote>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
