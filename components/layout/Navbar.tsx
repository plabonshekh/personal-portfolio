"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/personalInfo";

const navLinks = [
  { label: "Case Studies", href: "/#work" },
  { label: "Career", href: "/#experience" },
  { label: "Leadership", href: "/#beyond" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Over an always-dark band (data-band="dark"), the header switches to its
    // dark styles so it never sits as a light slab on a black section.
    const probeY = 36; // roughly the vertical middle of the header
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const bands = document.querySelectorAll<HTMLElement>('[data-band="dark"]');
      let dark = false;
      bands.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) dark = true;
      });
      setOverDark(dark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // The resume viewer is a full-screen page with its own header.
  if (pathname === "/resume") return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        // "dark" switches the header's children to their dark styles; the
        // header's own background is set directly because Tailwind's dark:
        // variant only matches descendants of .dark, not the element itself.
        overDark && "dark",
        !scrolled
          ? "bg-transparent"
          : overDark
            ? "bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800"
            : "bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-body text-sm font-semibold tracking-widest uppercase text-neutral-900 dark:text-neutral-100 hover:opacity-60 transition-opacity"
        >
          {personalInfo.name.split(" ")[0]} {personalInfo.name.split(" ")[1]}
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/resume"
            className="text-sm font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-900 px-4 py-1.5 rounded-full transition-all"
          >
            Resume
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-150 ease-out",
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
          <ul className="flex flex-col px-6 py-5 gap-5">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium text-neutral-700 dark:text-neutral-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/resume"
                onClick={() => setMenuOpen(false)}
                className="inline-flex text-sm font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 px-4 py-1.5 rounded-full"
              >
                Resume
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
