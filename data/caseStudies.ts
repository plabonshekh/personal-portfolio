import { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "launching-voxcruit-ai-platform",
    title: "Launching Voxcruit: AI-Powered Recruitment Platform",
    tagline: "Built a 0→1 AI hiring SaaS to 94% matching accuracy and 2.5x faster processing, owned from problem to launch",
    company: "Penta Global Ltd.",
    timeline: "2023 – 2024",
    role: "Senior Product Manager (Lead)",
    coverImage: "/images/case-studies/voxcruit.jpg",
    accentColor: "#7C3AED",
    tags: ["AI/ML", "0→1", "AI SaaS", "B2B"],
    metrics: [
      { label: "AI Matching Accuracy", value: "94%", context: "at platform launch" },
      { label: "Processing Speed", value: "2.5x", context: "faster than before" },
      { label: "Ownership", value: "0→1", context: "from problem to launch" },
    ],
    sections: [
      {
        heading: "The Challenge",
        body: "Penta Global needed to build Voxcruit, an AI hiring SaaS, from zero. The challenge was defining an entirely new product in a competitive market while running a portfolio of enterprise and national-scale platforms at the same time. There was no prior product, no established user base and no validated AI pipeline.",
        type: "text",
      },
      {
        heading: "Discovery & Strategy",
        body: "I led discovery: competitive analysis, interviews with HR teams and technical scoping with the AI/ML engineers. The key insight was that existing tools had high recall but poor precision. We flipped this by focusing on matching quality over volume. I wrote the foundational PRD and set north-star metrics around matching accuracy and time-to-shortlist.",
        type: "text",
      },
      {
        heading: "Building 0→1",
        body: "Working across engineering, data science and UX, I took the product from concept through MVP to launch. I defined the matching requirements and evaluation criteria, owned feature priorities and ran sprint frameworks, KPI retrospectives and a phased rollout. The AI pipeline was refined on real recruiter feedback, taking matching accuracy from about 70% in early testing to 94% at launch.",
        type: "text",
      },
      {
        heading: "Results & Impact",
        body: "Voxcruit launched with 94% AI matching accuracy, above its initial target, and 2.5x faster processing. The product became a key commercial offering in Penta Global's AI portfolio.",
        type: "text",
      },
    ],
    featured: true,
  },
  {
    slug: "archiconnect-revenue-growth",
    title: "Driving 80% MoM Revenue Growth at ArchiConnect",
    tagline: "Optimised a B2B marketplace's funnel and monetisation, delivering 80% MoM revenue growth for 3 months in a row",
    company: "ArchiConnect",
    timeline: "May 2022 – June 2023",
    role: "Senior Product Manager",
    coverImage: "/images/case-studies/archiconnect.jpg",
    accentColor: "#06B6D4",
    tags: ["B2B SaaS", "Growth", "Marketplace", "Funnel Optimisation"],
    metrics: [
      { label: "MoM Revenue Growth", value: "80%", context: "for 3 months in a row" },
      { label: "Retention Improvement", value: "+35%", context: "via experimentation" },
      { label: "Conversion Rate", value: "+30%", context: "through A/B and usability testing" },
    ],
    sections: [
      {
        heading: "The Situation",
        body: "ArchiConnect was a B2B professional marketplace with strong supply but a weak demand side: conversion was low, retention was flat and revenue growth had stalled. I joined as Senior PM to own the strategy and turn the numbers around.",
        type: "text",
      },
      {
        heading: "Research & Diagnosis",
        body: "I ran 50+ user and stakeholder interviews and a deep funnel analysis to find where and why users dropped off. The core issues: a friction-heavy onboarding flow, misaligned pricing tiers, and a discovery experience that didn't surface relevant suppliers fast enough. I turned this into a prioritised experimentation roadmap.",
        type: "text",
      },
      {
        heading: "What We Changed",
        body: "I led 25 people in 6 cross-functional teams (engineering, UX, QA, marketing, sales) through a series of high-impact experiments: streamlined onboarding, revised pricing and packaging, better supplier discovery, a redesigned homepage, and A/B tests on key conversion points. Every change was tied to a hypothesis, measured and iterated on quickly.",
        type: "text",
      },
      {
        heading: "Results",
        body: "Revenue grew 80% month over month for three months in a row. Retention improved by 35% and conversion by 30%. These results came from analytics-led product decisions: no new features for their own sake, just systematic removal of friction and better alignment between product and user intent.",
        type: "text",
      },
    ],
    featured: false,
  },
  {
    slug: "election-management-system",
    title: "Election Management System: 1M+ Downloads in 30 Days",
    tagline: "Led the product lifecycle of Bangladesh's national Election Management System: zero downtime under peak load, 1M+ mobile downloads in 30 days",
    company: "Penta Global Ltd.",
    timeline: "2023 – 2024",
    role: "Senior Product Manager (Lead)",
    coverImage: "/images/case-studies/election.jpg",
    accentColor: "#F59E0B",
    tags: ["GovTech", "Mobile", "National Scale", "High Availability"],
    metrics: [
      { label: "Mobile Downloads", value: "1M+", context: "within 30 days of launch" },
      { label: "Peak Load Downtime", value: "0", context: "through live countrywide operations" },
      { label: "Growth Experiments", value: "A/B", context: "tests on CTAs and notifications" },
    ],
    sections: [
      {
        heading: "The Scale of the Challenge",
        body: "A national election system is one of the highest-stakes product challenges there is: zero tolerance for downtime, millions of concurrent users and a hard deadline tied to a national calendar. I owned the product lifecycle of Bangladesh's Election Management System across web and mobile.",
        type: "text",
      },
      {
        heading: "Planning for Peak",
        body: "I worked closely with engineering to define load-testing benchmarks, failover strategies and a phased rollout plan. On the product side, I drove a simplified UX for diverse literacy levels, from first-time smartphone users to election officials. Every feature was tested against real-world constraints before deployment.",
        type: "text",
      },
      {
        heading: "Go-to-Market & Rollout",
        body: "I coordinated the rollout across public-sector stakeholders, compliance teams and engineering: phased deployment, real-time monitoring and a rapid-response escalation process I defined. For the mobile app, I ran A/B tests on CTA flows and notification strategies and turned user feedback into quick iterations.",
        type: "text",
      },
      {
        heading: "Outcome",
        body: "The mobile app reached 1M+ downloads within 30 days of launch, an unprecedented scale for a government app in Bangladesh. The system ran with zero downtime through live countrywide operations. The project became a reference case for GovTech product delivery in the region.",
        type: "text",
      },
    ],
    featured: false,
  },
];
