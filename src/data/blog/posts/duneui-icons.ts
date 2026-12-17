import type { BlogPost } from "../types";

export const duneuiIconsPost: BlogPost = {
  slug: "sculpting-1818-geometric-svg-glyphs",
  title: "Sculpting 1,818 Geometric SVG Glyphs on a 24×24 Optical Grid",
  excerpt:
    "How we designed DuneUI Icons across 16 categories and 3 visual styles—outline, duotone, and editorial two-tone—so every icon stays razor-sharp in dark and light UIs.",
  category: "Design Systems",
  date: "2026-08-14",
  readTime: "6 min read",
  author: { name: "Fabian Hermar", role: "Founder, Boxode" },
  aura: "solar",
  repoUrl: "https://github.com/FabianHermar/neoicons",
  issuesUrl: "https://github.com/FabianHermar/neoicons/issues",
  liveUrl: "https://duneui.dev/icons",
  tldr: [
    "DuneUI Icons includes 606 unique geometric glyphs rendered in 3 cohesive styles—1,818 standalone, framework-agnostic SVG files in total.",
    "Every icon is optically balanced on a 24×24 grid rather than blindly scaled to identical bounding boxes.",
    "Drop any SVG directly into React, Astro, Vue, Svelte, or raw HTML with zero runtime icon loader.",
  ],
  sections: [
    {
      id: "why-another-icon-set",
      heading: "Why We Built Our Own Geometric Icon System",
      paragraphs: [
        "When designing DuneUI's 600+ components, we noticed a recurring friction point: mixing third-party icon packs introduced subtle mismatches in stroke terminals, corner radii, and optical weight—especially on high-contrast dark interfaces.",
        "DuneUI Icons was created to give the entire Boxode ecosystem a unified visual voice: crisp geometric geometry, rounded optical joins, and deliberate negative space that reads cleanly from 14px toolbar buttons up to 48px feature callouts.",
      ],
    },
    {
      id: "optical-balance-rules",
      heading: "Optical Balance Over Mathematical Rigidity",
      paragraphs: [
        "A circle, a square, and a diagonal arrow that share the exact same 18×18 pixel bounding box will never appear the same size to the human eye. Our 24×24 grid uses disciplined keylines so every glyph carries equal visual mass:",
      ],
      bullets: [
        {
          lead: "Live Area & Padding",
          detail:
            "A 2px safe margin surrounds the 20×20 core canvas, allowing rounded caps and diagonal vertices to breathe without clipping.",
        },
        {
          lead: "Three Coordinated Styles",
          detail:
            "Every one of the 606 base glyphs ships in Outline (clean precision), Duotone (layered depth via opacity), and Editorial Two-Tone (accent contrast for hero surfaces).",
        },
        {
          lead: "Minimal SVG Path Markup",
          detail:
            "All 1,818 SVGs are stripped of editor metadata, redundant transforms, and hardcoded pixel fills so `currentColor` works effortlessly with Tailwind text utilities.",
        },
      ],
    },
    {
      id: "using-duneui-icons",
      heading: "How to Use DuneUI Icons in Your Stack",
      paragraphs: [
        "Because every icon is a standalone SVG file, you never have to bundle an entire 600-icon sprite sheet or install a framework-specific runtime wrapper. Copy the SVG directly from duneui.dev/icons or import only the files you need from the repository.",
      ],
      codeTitle: "JSX / HTML — drop-in usage with currentColor",
      code: `<svg\n  viewBox="0 0 24 24"\n  width="20"\n  height="20"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="1.75"\n  class="text-sky-400"\n  aria-hidden="true"\n>\n  <path d="M6 18L18 6M9 6h9v9" stroke-linecap="round" stroke-linejoin="round" />\n</svg>`,
      callout: {
        variant: "tip",
        title: "Accessibility Reminder",
        body: "Always add `aria-hidden=\"true\"` to decorative icons next to text labels, and provide an explicit `aria-label` on icon-only buttons.",
      },
    },
    {
      id: "requesting-icons-and-reporting-bugs",
      heading: "Requesting New Glyphs or Reporting SVG Issues",
      paragraphs: [
        "Missing a domain-specific glyph or noticed an alignment glitch at 16px? Open an issue in the DuneUI Icons repository (`FabianHermar/neoicons`) with the icon name, style variant (outline, duotone, or two-tone), and the use case. Community SVG contributions that adhere to the 24×24 keyline spec are welcome via pull request.",
      ],
    },
  ],
};
