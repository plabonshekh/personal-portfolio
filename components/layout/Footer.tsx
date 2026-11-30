"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/personalInfo";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/resume") return null;

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm font-semibold tracking-widest uppercase text-neutral-500 dark:text-neutral-400">
          {personalInfo.name}
        </p>
        <div className="flex items-center gap-6">
          <Link
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            LinkedIn
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-1 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            Email
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
