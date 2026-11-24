export const LOGO_ASSETS = [
  {
    name: "Wordmark — Light on Dark",
    file: "/svg/WLWT.svg",
    filename: "boxode-wordmark-white.svg",
    surface: "dark" as const,
    specs: "Primary · Min width 96px · SVG Vector",
    note: "Default lockup for dark cosmic surfaces, documentation headers, and slide decks.",
  },
  {
    name: "Wordmark — Dark on Light",
    file: "/svg/BLWT.svg",
    filename: "boxode-wordmark-black.svg",
    surface: "light" as const,
    specs: "Inverted · Min width 96px · SVG Vector",
    note: "Use on bright surfaces, print media, light-mode embeds, or press releases.",
  },
  {
    name: "Isometric Emblem — White",
    file: "/svg/BWL.svg",
    filename: "boxode-mark-white.svg",
    surface: "dark" as const,
    specs: "1:1 Square · Min 24px · SVG Vector",
    note: "Standalone faceted cube mark for GitHub avatars, favicons, and compact UI badges.",
  },
  {
    name: "Isometric Emblem — Black",
    file: "/svg/BBL.svg",
    filename: "boxode-mark-black.svg",
    surface: "light" as const,
    specs: "1:1 Square · Min 24px · SVG Vector",
    note: "High-contrast monochrome emblem for light backgrounds and monochrome print.",
  },
];

export const COLOR_TOKENS = [
  { name: "Cosmic Void", hex: "#04060C", token: "--bg", role: "Primary Canvas", contrast: "Base" },
  { name: "Deep Space", hex: "#080C17", token: "--bg-elevated", role: "Elevated Surface", contrast: "Surface" },
  { name: "Starlight Ink", hex: "#EDF1F7", token: "--text", role: "Primary Text", contrast: "17.4:1 AAA" },
  { name: "Orbital Cyan", hex: "#38BDF8", token: "--cyan", role: "Primary Light Accent", contrast: "9.8:1 AAA" },
  { name: "Horizon Steel", hex: "#1C4D70", token: "--horizon", role: "Planetary Atmosphere", contrast: "Ambient" },
  { name: "Telemetry Emerald", hex: "#10B981", token: "--emerald", role: "Live Status / OSS", contrast: "7.7:1 AAA" },
  { name: "Nova Violet", hex: "#818CF8", token: "--violet", role: "Compute / AI Accent", contrast: "6.4:1 AA+" },
  { name: "Solar Amber", hex: "#F59E0B", token: "--amber", role: "Iconography Accent", contrast: "9.2:1 AAA" },
];

export const CSS_TOKEN_SNIPPET = `:root {
  --boxode-bg: #04060c;
  --boxode-surface: #080c17;
  --boxode-text: #edf1f7;
  --boxode-cyan: #38bdf8;
  --boxode-horizon: #1c4d70;
  --boxode-emerald: #10b981;
  --boxode-violet: #818cf8;
  --boxode-amber: #f59e0b;
}`;

export const TYPOGRAPHY_SPECS = [
  {
    role: "Display / Headlines",
    family: "Syne",
    weights: "500 · 600 · 700 · 800",
    tracking: "-0.035em to -0.04em",
    sampleClass: "font-display text-3xl font-bold tracking-[-0.035em]",
    sample: "Built for the next orbit.",
  },
  {
    role: "UI & Body Copy",
    family: "Space Grotesk",
    weights: "400 · 500 · 600 · 700",
    tracking: "-0.01em to 0em",
    sampleClass: "font-sans text-xl",
    sample: "Zero lock-in, local-first engineering for modern developers.",
  },
  {
    role: "Editorial Italic Accent",
    family: "Instrument Serif",
    weights: "400 Italic",
    tracking: "0em",
    sampleClass: "font-serif text-3xl italic",
    sample: "Open-source craft in deep space.",
  },
  {
    role: "Telemetry & Terminal",
    family: "JetBrains Mono",
    weights: "400 · 500 · 600",
    tracking: "+0.08em to +0.16em (uppercase)",
    sampleClass: "font-mono text-sm text-[var(--cyan-bright)]",
    sample: "$ gh repo list Boxode --limit 10 // ALL SYSTEMS ORBITAL",
  },
];

export const PRESS_BOILERPLATES = [
  {
    id: "short-bio",
    label: "ONE-LINE BIO (SPEAKER / README)",
    text: "Boxode is an independent open-source software division crafting architectural UI primitives, local-first applications, and privacy-respecting creative tools.",
  },
  {
    id: "full-bio",
    label: "FULL PRESS BOILERPLATE",
    text: "Boxode (boxode.org) is an independent open-source software division founded by Fabian Hermar. Modeled after modern developer collectives, Boxode stewards cohesive, zero-lock-in projects including DuneUI (600+ Tailwind CSS v4 primitives), DuneUI Icons (1,818 geometric SVG glyphs), ClearCut Studio (100% local WASM + BYOK AI image editing at studio.fabianh.me), and Looma One (Rust + Tauri v2 offline productivity).",
  },
];
