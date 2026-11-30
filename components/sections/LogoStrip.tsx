"use client";

const keywords = [
  "Self-serve SaaS",
  "Shopify Apps",
  "Enterprise ERP",
  "GovTech",
  "AI / ML",
  "B2B SaaS",
  "Marketplace",
  "0 → 1",
  "CDR Analytics",
  "User Research",
  "Go-to-Market",
  "Product Strategy",
  "Agile",
  "Enterprise SaaS",
  "LLM Tooling",
  "Data Pipelines",
  "Social Impact",
];

export function LogoStrip() {
  // The list is rendered twice for a seamless loop; the copy is hidden from
  // screen readers so the keywords are announced once.
  const groups = [false, true];

  return (
    <div className="group border-y border-neutral-100 dark:border-neutral-900 py-5 overflow-hidden">
      <div
        className="flex w-max whitespace-nowrap group-hover:[animation-play-state:paused]"
        style={{ animation: "ticker 22s linear infinite" }}
      >
        {groups.map((isCopy) => (
          <ul key={String(isCopy)} aria-hidden={isCopy || undefined} className="flex" aria-label={isCopy ? undefined : "Areas of work"}>
            {keywords.map((kw) => (
              <li
                key={kw}
                className="inline-flex items-center gap-6 text-xs font-bold uppercase tracking-[0.25em] text-neutral-800 dark:text-neutral-300 px-6"
              >
                {kw}
                <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-600">·</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
