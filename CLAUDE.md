# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build (also type-checks)
npm run lint     # ESLint via next lint
npm run start    # Serve production build locally
```

There are no tests in this project.

To preview locally, run `npm run build && npm run start`, not `npm run dev`. Dev-server hot reload has repeatedly caused CSS/JS chunk 404s (stale chunk hashes), and a hard refresh doesn't fix them.

Deployment: Vercel auto-deploys on push to `main`.

## Architecture

**Next.js 14 App Router** portfolio with a single main page plus two additional routes. No API routes.

### Routes
- `app/page.tsx` — main portfolio page; a vertical stack of section components
- `app/resume/page.tsx` — full-screen iframe viewer for `public/resume.pdf` with a download button
- `app/case-studies/[slug]/page.tsx` — case study detail pages, statically generated via `generateStaticParams` from `data/caseStudies.ts` (adding an entry there creates a new page)

### Data layer (`data/`)
Most portfolio content lives in static TypeScript files: `personalInfo.ts`, `experience.ts`, `caseStudies.ts`, `skills.ts`, `achievements.ts`. Types are in `types/index.ts`. `personalInfo` also feeds `app/layout.tsx` metadata, `Navbar`, and `Footer`.

Not all content is in `data/`. Some sections hardcode their copy in local arrays inside the component: `About`, `BeyondPM`, `ImpactStrip`, and `LogoStrip`. Edit those components directly to change their text.

`lib/getCaseStudy.ts` is the only utility: finds a case study by slug from the data array.

### Component structure
- `components/sections/` — full-width page sections assembled in `app/page.tsx`
- `components/layout/` — `Navbar` and `Footer`, rendered in `app/layout.tsx`
- `components/ui/` — reusable primitives: `AnimatedSection`, `Badge`, `SectionHeading`
- `components/ThemeProvider.tsx` — custom light/dark context (no external library); persists to `localStorage`, toggles the `dark` class on `<html>`

Legacy, unused: `components/ui/Button.tsx` and `components/MotionProvider.tsx` aren't imported anywhere. They're the only code that still uses `framer-motion`, which remains in `package.json`. Button also references `accent`/`slate` classes that aren't part of the current theme. framer-motion was dropped on purpose, so don't bring these files back into use.

### Styling
Tailwind CSS with `darkMode: "class"`. Two custom fonts: `--font-playfair` (display/headings) and `--font-inter` (body). Use `font-display` and `font-body` Tailwind utilities to apply them. `cn()` from `lib/utils.ts` merges class names (`clsx` + `tailwind-merge`).

Scroll-triggered fade-in is handled by `AnimatedSection` using `IntersectionObserver`. Don't add an animation library. CSS keyframes (`fadeInUp`, `expandX`, `scaleIn`) are defined in `globals.css` for CSS-only animations.

The `.section-num` utility class renders large decorative background numbers behind section headings. On dark sections (`bg-neutral-950`), use `.section-num-dark` instead, because `.section-num` is too bright there.

### Theme
The design is intentionally black-and-white editorial. Avoid introducing color beyond neutrals unless explicitly requested. Dark mode uses `neutral-950` backgrounds and `neutral-50` text.

### Resume PDF
`public/resume.pdf` is served as a static file. `next.config.mjs` adds a `Content-Disposition: attachment; filename="Plabon_Shekh_Product_Manager.pdf"` header to `/resume.pdf` so browsers download it with the correct filename rather than `resume.pdf`. Do not remove this header config. When linking to the PDF for download, use a plain `<a href="/resume.pdf">` — Next.js `<Link>` does not work for static file downloads. Also keep the `download` attribute on those links; the header is what Vercel actually respects, but both are kept.

The `/resume` page embeds `/resume-view.pdf`, a rewrite in `next.config.mjs` to the same file that skips the attachment header. Without it the iframe renders blank. Site "Resume" buttons link to `/resume` (the viewer); the only download link is the one inside that page. Navbar and Footer return `null` on `/resume`.

### Path aliases
`@/` maps to the project root (configured in `tsconfig.json`).
