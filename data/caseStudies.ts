import { CaseStudy } from "@/types";

// Section headings follow one structure across all studies:
// The problem → Constraints → What I found → What I decided (with the option
// rejected) → What I did → Results → What I'd do differently.
// Leave a section out rather than pad it; the page renders only what exists.

export const caseStudies: CaseStudy[] = [
  {
    slug: "shopify-apps-activation-over-price",
    title: "Activation Over Price: Growing Two Shopify Apps",
    tagline: "Found that setup and retention, not price, were holding Flexibar and Gratify back, and moved the roadmap to activation. Gratify installs are up 42% in my second month.",
    company: "Inument Solutions",
    timeline: "Sep 2026 – Present",
    role: "Head of Product & Growth",
    tags: ["Shopify Apps", "Growth", "Activation", "Self-serve SaaS"],
    metrics: [
      { label: "Gratify installs", value: "+42%", context: "in my second month" },
      { label: "Growth bets", value: "9", context: "each with a KPI and a kill date" },
      { label: "Stores", value: "250", context: "across 50 countries" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Flexibar (sales bar and bundles) and Gratify (loyalty and rewards) are sold self-serve on the Shopify App Store by a lean team. I own the whole loop: priorities, roadmap, activation, listing and pricing. The first question was where growth was actually stuck.",
        ],
      },
      {
        heading: "What I found",
        body: [
          "Root cause before fix. I defined activation and time-to-first-value, then built the dashboard with AI tools. The data pointed to setup and retention, not price.",
        ],
      },
      {
        heading: "What I decided",
        body: [
          "The roadmap moved to activation. I relaunched Flexibar as \"Sales Bar & Bundles\", judged on order value, with pricing gated on activation.",
        ],
        aside: {
          label: "What we didn't do",
          body: "Lead with a price change. The data said price wasn't the blocker.",
        },
      },
      {
        heading: "What I did",
        body: [
          "Wrote a 12-month growth plan that benchmarked 5 category leaders and set 9 bets, each with a KPI and a kill date.",
          "Lead the product function across both apps: set priorities, review PRDs, user stories and UX flows, and guide junior PMs. Built 4 AI agents that automate routine work: competitor tracking, meeting prep, leadership updates and a team dashboard.",
        ],
      },
      {
        heading: "Results so far",
        body: [
          "Gratify installs rose 42% in my second month. Gratify now has 7 reviews and the Built for Shopify badge, Shopify's quality mark, and Flexibar kept its badge. Both apps run on about 250 stores in 50 countries.",
        ],
      },
    ],
  },
  {
    slug: "launching-voxcruit-ai-platform",
    title: "Launching Voxcruit: AI-Powered Recruitment Platform",
    tagline: "Built a 0→1 AI hiring SaaS to 94% matching accuracy and 2.5x faster processing, owned from problem to launch",
    company: "Penta Global Ltd.",
    timeline: "2023 – 2024",
    role: "Senior Product Manager (Lead)",
    tags: ["AI/ML", "0→1", "AI SaaS", "B2B"],
    metrics: [
      { label: "AI matching accuracy", value: "94%", context: "at platform launch" },
      { label: "Accuracy gain", value: "+24 pts", context: "from about 70% in early testing" },
      { label: "Processing speed", value: "2.5x", context: "faster processing" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Penta Global needed to build Voxcruit, an AI hiring SaaS, from zero, in a competitive market. There was no established user base and no validated AI pipeline.",
        ],
      },
      {
        heading: "Constraints",
        body: [
          "I was running a portfolio of enterprise and national-scale platforms at the same time, so Voxcruit had to be defined and shipped alongside them.",
        ],
      },
      {
        heading: "What I found",
        body: [
          "I led discovery: competitive analysis, interviews with HR teams and technical scoping with the AI/ML engineers. Existing tools had high recall but poor precision.",
        ],
      },
      {
        heading: "What I decided",
        body: [
          "Focus on matching quality over volume. I wrote the foundational PRD and set north-star metrics around matching accuracy and time-to-shortlist.",
        ],
        aside: {
          label: "What we didn't do",
          body: "Compete on volume, the way existing tools did.",
        },
      },
      {
        heading: "What I did",
        body: [
          "Working across engineering, data science and UX, I took the product from concept through MVP to launch. I defined the matching requirements and evaluation criteria, owned feature priorities, and ran sprint frameworks, KPI retrospectives and a phased rollout.",
          "The AI pipeline was refined on real recruiter feedback, taking matching accuracy from about 70% in early testing to 94% at launch.",
        ],
      },
      {
        heading: "Results",
        body: [
          "Voxcruit launched with 94% AI matching accuracy, above its initial target, and 2.5x faster processing. The product became a key commercial offering in Penta Global's AI portfolio.",
        ],
      },
    ],
  },
  {
    slug: "archiconnect-revenue-growth",
    title: "Driving 80% MoM Revenue Growth at ArchiConnect",
    tagline: "Optimised a B2B marketplace's funnel and monetisation, delivering 80% MoM revenue growth for 3 months in a row",
    company: "ArchiConnect",
    timeline: "May 2022 – June 2023",
    role: "Senior Product Manager",
    tags: ["B2B SaaS", "Growth", "Marketplace", "Funnel Optimisation"],
    metrics: [
      { label: "MoM revenue growth", value: "80%", context: "for 3 months in a row" },
      { label: "Retention", value: "+35%", context: "via experimentation" },
      { label: "Conversion", value: "+30%", context: "through A/B and usability testing" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "ArchiConnect was a B2B professional marketplace with strong supply but a weak demand side: conversion was low, retention was flat and revenue growth had stalled. I joined as Senior PM to own the strategy and turn the numbers around.",
        ],
      },
      {
        heading: "What I found",
        body: [
          "I ran 50+ user and stakeholder interviews and a deep funnel analysis to find where and why users dropped off. The core issues: a friction-heavy onboarding flow, misaligned pricing tiers, and a discovery experience that didn't surface relevant suppliers fast enough.",
        ],
      },
      {
        heading: "What I decided",
        body: [
          "Remove friction systematically and align the product with user intent. I turned the diagnosis into a prioritised experimentation roadmap, with every change tied to a hypothesis.",
        ],
        aside: {
          label: "What we didn't do",
          body: "Build new features for their own sake.",
        },
      },
      {
        heading: "What I did",
        body: [
          "I led 25 people in 6 cross-functional teams (engineering, UX, QA, marketing, sales) through a series of high-impact experiments: streamlined onboarding, revised pricing and packaging, better supplier discovery, a redesigned homepage, and A/B tests on key conversion points. Each change was measured and iterated on quickly.",
        ],
      },
      {
        heading: "Results",
        body: [
          "Revenue grew 80% month over month for three months in a row. Retention improved by 35% and conversion by 30%.",
        ],
      },
    ],
  },
  {
    slug: "election-management-system",
    title: "Election Management System: 1M+ Downloads in 30 Days",
    tagline: "Led the product lifecycle of Bangladesh's national Election Management System: zero downtime under peak load, 1M+ mobile downloads in 30 days",
    company: "Penta Global Ltd.",
    timeline: "2023 – 2024",
    role: "Senior Product Manager (Lead)",
    tags: ["GovTech", "Mobile", "National Scale", "High Availability"],
    metrics: [
      { label: "Mobile downloads", value: "1M+", context: "within 30 days of launch" },
      { label: "Downtime at peak load", value: "0", context: "through live countrywide operations" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "I owned the product lifecycle of Bangladesh's Election Management System across web and mobile. A national election system is one of the highest-stakes products there is.",
        ],
      },
      {
        heading: "Constraints",
        body: [
          "Zero tolerance for downtime, millions of concurrent users, and a hard deadline tied to the national calendar. Users ranged from first-time smartphone users to election officials.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "Planning for peak: I worked with engineering to define load-testing benchmarks, failover strategies and a phased rollout plan. On the product side, I drove a simplified UX for diverse literacy levels, and every feature was tested against real-world constraints before deployment.",
          "Rollout: I coordinated public-sector stakeholders, compliance teams and engineering through phased deployment, real-time monitoring and a rapid-response escalation process I defined. For the mobile app, I ran A/B tests on CTA flows and notification strategies and turned user feedback into quick iterations.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The mobile app reached 1M+ downloads within 30 days of launch, an unprecedented scale for a government app in Bangladesh. The system ran with zero downtime through live countrywide operations. The project became a reference case for GovTech product delivery in the region.",
        ],
      },
    ],
  },
];
