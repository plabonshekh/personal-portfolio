import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { personalInfo } from "@/data/personalInfo";

export const metadata: Metadata = {
  title: `Resume | ${personalInfo.name}`,
};

export default function ResumePage() {
  return (
    <div className="fixed inset-0 w-screen h-[100dvh] bg-neutral-950 flex flex-col">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-neutral-900 border-b border-neutral-800 shrink-0">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{personalInfo.name}</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile browsers often can't render a PDF inside an iframe, so offer the file directly. */}
          <a
            href="/resume-view.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-neutral-300 hover:text-white px-3 py-1.5 transition-colors"
          >
            Open PDF
          </a>
          <a
            href="/resume.pdf"
            download="Plabon_Shekh_Product_Manager"
            className="text-sm font-semibold text-neutral-950 bg-white px-4 py-1.5 rounded-full hover:bg-neutral-200 transition-colors"
          >
            Download
          </a>
        </div>
      </div>
      <iframe
        src="/resume-view.pdf#view=FitH"
        className="flex-1 w-full border-none bg-neutral-800"
        title="Plabon Shekh, Product Manager Resume"
      />
    </div>
  );
}
