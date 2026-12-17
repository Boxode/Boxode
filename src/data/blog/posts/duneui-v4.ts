import type { BlogPost } from "../types";

export const duneuiV4Post: BlogPost = {
  slug: "zero-runtime-tailwind-v4-primitives",
  title: "Why Zero-Runtime Tailwind CSS v4 Primitives Win in Production",
  excerpt:
    "A deep technical breakdown of how DuneUI delivers 600+ responsive UI components with zero third-party runtime JavaScript, strict semantic HTML, and native CSS custom properties.",
  category: "Engineering",
  date: "2026-10-18",
  readTime: "8 min read",
  author: { name: "Fabian Hermar", role: "Founder, Boxode" },
  aura: "flare",
  repoUrl: "https://github.com/FabianHermar/DuneUI",
  issuesUrl: "https://github.com/FabianHermar/DuneUI/issues",
  liveUrl: "https://duneui.dev",
  tldr: [
    "Traditional UI libraries ship heavy runtime wrappers, CSS-in-JS engines, and opaque abstractions that slow down hydration and complicate upgrades.",
    "DuneUI ships 600+ copy-and-paste architectural primitives built purely on Tailwind CSS v4 and semantic HTML.",
    "You keep 100% ownership of the markup, zero dependency lock-in, and sub-millisecond styling performance.",
  ],
  sections: [
    {
      id: "the-problem-with-runtime-kits",
      heading: "The Hidden Cost of Runtime Component Packages",
      paragraphs: [
        "Most frontend teams start a project by installing a heavyweight component library to move fast. Six months later, the cracks show: upgrading React or Next.js breaks peer dependencies, overriding an internal padding token requires brittle `!important` hacks, and your client bundle ships 80 KB of runtime styling logic before your own application code even executes.",
        "DuneUI was engineered to eliminate that tradeoff. Instead of hiding HTML behind 14 layers of proprietary React props, every component is authored as clean, readable, semantic markup styled with native Tailwind CSS v4 utilities.",
      ],
    },
    {
      id: "how-duneui-works",
      heading: "How DuneUI Is Architected Under the Hood",
      paragraphs: [
        "DuneUI organizes 600+ responsive components across 60 distinct architectural categories—from navigation bars, bento layouts, and pricing matrices to command palettes, dashboards, and empty states. Every primitive is audited against four non-negotiable constraints:",
      ],
      bullets: [
        {
          lead: "Semantic HTML First",
          detail:
            "Proper landmarks (`<nav>`, `<main>`, `<article>`, `<dialog>`), native `<button>` and `<a>` elements, and explicit ARIA attributes where needed—never clickable `<div>` soup.",
        },
        {
          lead: "Tailwind CSS v4 Native Tokens",
          detail:
            "Built around `@theme` CSS custom properties so dark mode, surface elevation, and brand accents cascade cleanly through native CSS without JavaScript theme contexts.",
        },
        {
          lead: "Framework Agnostic",
          detail:
            "Because components rely on standard HTML and CSS, they drop straight into Next.js, Astro, Vite, Remix, SvelteKit, Vue, or Laravel Blade with minimal adaptation.",
        },
        {
          lead: "Zero Runtime Overhead",
          detail:
            "No client-side style injection, no runtime class parsers, and zero third-party UI package lock-in.",
        },
      ],
    },
    {
      id: "how-to-use-duneui",
      heading: "How to Integrate DuneUI Into Your Project",
      paragraphs: [
        "Using DuneUI requires only Tailwind CSS v4 in your existing codebase. Browse a category on duneui.dev, inspect the responsive preview across desktop and mobile viewports, copy the markup directly into your component file, and wire your own data or state.",
      ],
      codeTitle: "globals.css — Tailwind CSS v4 token foundation",
      code: `@import "tailwindcss";\n\n@theme inline {\n  --color-surface: #080c17;\n  --color-accent: #38bdf8;\n  --font-display: var(--font-syne), sans-serif;\n  --font-sans: var(--font-space-grotesk), sans-serif;\n}`,
      callout: {
        variant: "tip",
        title: "Best Practice for Teams",
        body: "Keep copied DuneUI primitives inside a dedicated `src/components/ui/` or `src/features/` folder and customize them via CSS tokens rather than hardcoding hex colors per component.",
      },
    },
    {
      id: "edge-cases-and-bug-reports",
      heading: "Found a Visual Glitch or Accessibility Bug?",
      paragraphs: [
        "Testing 600+ components across every browser engine is an ongoing collective effort. If you spot a broken responsive breakpoint, a keyboard focus trap, a contrast issue, or an unexpected Tailwind v4 class conflict, open an issue in the DuneUI repository.",
        "Include the component category and name, your Tailwind CSS version, a screenshot or minimal code snippet, and the browser where it occurred. Pull requests fixing semantic markup or adding reduced-motion support are always prioritized.",
      ],
    },
  ],
};
