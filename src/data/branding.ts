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
  { name: "Cosmic Void", hex: "#060608", token: "--bg", role: "Primary Canvas", contrast: "Base" },
  { name: "Deep Space", hex: "#0e0c11", token: "--bg-elevated", role: "Elevated Surface", contrast: "Surface" },
  { name: "Bone Starlight", hex: "#efeae0", token: "--text", role: "Primary Text", contrast: "16.8:1 AAA" },
  { name: "Solar Flare", hex: "#ff5a1f", token: "--flare", role: "Primary Light Accent", contrast: "6.5:1 AA" },
  { name: "Ember Horizon", hex: "#5a1d0c", token: "--horizon", role: "Planetary Atmosphere", contrast: "Ambient" },
  { name: "Ion Signal", hex: "#b8f23b", token: "--ion", role: "Live Status / OSS", contrast: "15.3:1 AAA" },
  { name: "Nebula Bloom", hex: "#c86bff", token: "--nebula", role: "Compute / AI Accent", contrast: "6.8:1 AA" },
  { name: "Solar Gold", hex: "#ffc93c", token: "--solar", role: "Iconography Accent", contrast: "13.2:1 AAA" },
];

export const CSS_TOKEN_SNIPPET = `:root {
  --boxode-bg: #060608;
  --boxode-surface: #0e0c11;
  --boxode-text: #efeae0;
  --boxode-flare: #ff5a1f;
  --boxode-horizon: #5a1d0c;
  --boxode-ion: #b8f23b;
  --boxode-nebula: #c86bff;
  --boxode-solar: #ffc93c;
}`;

export const TYPOGRAPHY_SPECS = [
  {
    role: "Display / Headlines",
    family: "Big Shoulders",
    weights: "700 · 800 · 900 (uppercase)",
    tracking: "0em to +0.01em",
    sampleClass: "font-display text-4xl font-black uppercase leading-[0.9]",
    sample: "Built for the next orbit.",
  },
  {
    role: "UI & Body Copy",
    family: "IBM Plex Sans",
    weights: "400 · 500 · 600",
    tracking: "0em",
    sampleClass: "font-sans text-xl",
    sample: "Zero lock-in, local-first engineering for modern developers.",
  },
  {
    role: "Wordmark Signature",
    family: "Unbounded",
    weights: "800 · 900",
    tracking: "-0.04em",
    sampleClass: "font-[family-name:var(--font-wordmark)] text-3xl font-black tracking-[-0.04em]",
    sample: "Boxode",
  },
  {
    role: "Telemetry & Terminal",
    family: "IBM Plex Mono",
    weights: "400 · 500 · 600",
    tracking: "+0.14em to +0.2em (uppercase)",
    sampleClass: "font-mono text-sm text-[var(--flare-bright)]",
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
    text: "Boxode (boxode.org) is an independent open-source software division founded by Fabian Hermar. Modeled after modern developer collectives, Boxode stewards cohesive, zero-lock-in projects including DuneUI (600+ Tailwind CSS v4 primitives), DuneUI Icons (1,818 geometric SVG glyphs), ClearCut Studio (100% local WASM + BYOK AI image editing at ccut.app), and Looma One (Rust + Tauri v2 offline productivity).",
  },
];
