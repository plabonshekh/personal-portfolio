"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/personalInfo";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="flex flex-col justify-center">
          {/* Main headline */}
          <h1
            style={{ animation: "fadeInUp 0.6s ease-out 0.2s both" }}
            className="font-display text-5xl font-black leading-[1.05] tracking-tight text-neutral-900 dark:text-white md:text-6xl lg:text-7xl mb-8"
          >
            I build digital
            <br />
            products that
            <br />
            <span className="italic font-normal">operate at scale.</span>
          </h1>

          {/* Byline: who, what, where */}
          <div
            style={{ animation: "fadeInUp 0.5s ease-out 0.3s both" }}
            className="flex items-center gap-4 border-t border-neutral-200 dark:border-neutral-800 pt-6 mb-6"
          >
            <div className="relative h-16 w-12 shrink-0 overflow-hidden border border-neutral-200 dark:border-neutral-800 lg:hidden">
              <Image
                src="/images/plabon.jpeg"
                alt=""
                fill
                sizes="48px"
                className="object-cover object-top grayscale"
                priority
              />
            </div>
            <div className="text-sm leading-snug">
              <p className="font-semibold text-neutral-900 dark:text-white">
                {personalInfo.name}
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">
                Head of Product &amp; Growth, Inument Solutions
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">
                Dhaka · Open to remote and global roles
              </p>
            </div>
          </div>

          {/* Bio */}
          <p
            style={{ animation: "fadeInUp 0.5s ease-out 0.4s both" }}
            className="max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400 mb-10"
          >
            I started as a founding engineer. Now I own products end to end, from
            vision and roadmap to rollout and results: enterprise ERP, national
            GovTech that millions depend on, AI SaaS, and self-serve Shopify apps.
            Business and technical PM in one person.
          </p>

          {/* CTAs */}
          <div
            style={{ animation: "fadeInUp 0.4s ease-out 0.5s both" }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="#work"
              className="inline-flex items-center gap-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-7 py-3.5 rounded-full text-sm font-semibold hover:opacity-80 transition-opacity"
            >
              View My Work
              <ArrowDown size={14} />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              View Resume
            </Link>
          </div>
        </div>

        {/* Profile photo */}
        <div
          style={{ animation: "scaleIn 0.7s ease-out 0.4s both" }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative w-72 xl:w-80 aspect-[3/4] overflow-hidden border border-neutral-200 dark:border-neutral-800">
            <Image
              src="/images/plabon.jpeg"
              alt="Plabon Shekh, Head of Product & Growth"
              fill
              sizes="(min-width: 1280px) 320px, 288px"
              className="object-cover object-center grayscale"
              priority
            />
          </div>
        </div>

        </div>
      </div>
    </section>
  );
}
