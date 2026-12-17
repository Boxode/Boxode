export type ProjectCategory = "all" | "ui-systems" | "local-first";
export type ProjectAura = "flare" | "ion" | "nebula" | "solar";

export interface EcosystemProject {
  id: string;
  name: string;
  shortHook: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  status: "Active" | "Beta" | "In Orbit";
  license: string;
  licenseDetail?: string;
  version: string;
  aura: ProjectAura;
  featured?: boolean;
  repoUrl: string;
  websiteUrl?: string;
  command: string;
  stack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  terminalOutput: string[];
}

export const BOXODE_PROJECTS: EcosystemProject[] = [
  {
    id: "duneui",
    name: "DuneUI",
    shortHook: "600+ semantic Tailwind CSS v4 components—copy markup, zero JS runtime.",
    tagline: "Architectural UI primitives built natively for Tailwind CSS v4",
    description:
      "600+ responsive components across 60 categories authored in strict semantic HTML and native Tailwind CSS v4 tokens. Copy any component directly into your codebase without runtime wrappers.",
    category: "ui-systems",
    categoryLabel: "UI & Design Systems",
    status: "Active",
    license: "MIT",
    version: "v2.0",
    aura: "flare",
    repoUrl: "https://github.com/FabianHermar/DuneUI",
    websiteUrl: "https://duneui.dev",
    command: "git clone https://github.com/FabianHermar/DuneUI.git",
    stack: ["Tailwind CSS v4", "Astro", "TypeScript", "Semantic HTML"],
    metrics: [
      { label: "Components", value: "600+" },
      { label: "Categories", value: "60" },
      { label: "Runtime JS", value: "0 KB" },
    ],
    terminalOutput: [
      "✓ Resolved DuneUI v2.0.0",
      "→ 600 semantic components · 60 architectural categories",
      "→ Tailwind CSS v4 native tokens · 0 KB runtime JS",
      "READY · Copy any primitive directly into your codebase.",
    ],
  },
  {
    id: "duneui-icons",
    name: "DuneUI Icons",
    shortHook: "1,818 sculpted geometric SVG glyphs across 3 visual styles.",
    tagline: "Sculpted 24×24 geometric SVG glyph library",
    description:
      "606 precision SVG glyphs across 16 categories in Outline, Duotone, and Editorial Two-Tone (1,818 standalone SVGs). Optically balanced on a 24×24 grid and framework agnostic.",
    category: "ui-systems",
    categoryLabel: "UI & Design Systems",
    status: "Active",
    license: "MIT",
    version: "v1.4",
    aura: "solar",
    repoUrl: "https://github.com/FabianHermar/neoicons",
    websiteUrl: "https://duneui.dev/icons",
    command: "git clone https://github.com/FabianHermar/neoicons.git",
    stack: ["SVG", "24×24 Grid", "3 Styles", "Framework Agnostic"],
    metrics: [
      { label: "Unique Glyphs", value: "606" },
      { label: "Total SVGs", value: "1,818" },
      { label: "Styles", value: "3" },
    ],
    terminalOutput: [
      "✓ Indexed 606 glyphs × 3 visual styles (1,818 SVG files)",
      "→ Outline · Duotone · Editorial Two-Tone",
      "→ Strict 24×24 optical grid · tree-shakeable",
      "READY · Drop into React, Vue, Astro, Svelte, or raw HTML.",
    ],
  },
  {
    id: "clearcut-studio",
    name: "ClearCut Studio",
    shortHook: "In-browser WASM image editor & BYOK AI studio—0 KB uploaded.",
    tagline: "In-browser WASM image editor & BYOK AI creative studio",
    description:
      "Background removal, canvas editing, and integrated Bring-Your-Own-Key multi-provider AI generation running directly in your browser (or as an offline PWA). Your files stay on your device.",
    category: "local-first",
    categoryLabel: "Local-First & AI Apps",
    status: "Active",
    license: "MIT",
    version: "v1.1",
    aura: "ion",
    repoUrl: "https://github.com/FabianHermar/clearcut-studio",
    websiteUrl: "https://ccut.app",
    command: "git clone https://github.com/FabianHermar/clearcut-studio.git",
    stack: ["WebAssembly", "On-Device ONNX", "BYOK AI", "PWA"],
    metrics: [
      { label: "Cloud Uploads", value: "0 KB" },
      { label: "Inference", value: "Local + BYOK" },
      { label: "Platform", value: "Web + PWA" },
    ],
    terminalOutput: [
      "✓ Loaded WASM image pipeline + on-device ONNX runtime",
      "→ Integrated BYOK AI adapters: OpenAI · Gemini · FLUX · SD 3.5",
      "→ Network egress: 0 bytes · API keys isolated in local storage",
      "READY · Live at ccut.app.",
    ],
  },
  {
    id: "looma-one",
    name: "Looma One",
    shortHook: "Offline-first desktop productivity suite built with Rust & Tauri v2.",
    tagline: "Offline-first productivity suite built with Rust & Tauri v2",
    description:
      "A cross-platform document, spreadsheet, and presentation workspace engineered with a native Rust backend via Tauri v2 and a custom React canvas engine for offline speed and local file sovereignty.",
    category: "local-first",
    categoryLabel: "Local-First & AI Apps",
    status: "Beta",
    license: "Open Core",
    licenseDetail:
      "Open Core: Core local editor engine, file format bindings, and community plugins are MIT-licensed; commercial team sync and enterprise packaging are source-available.",
    version: "v0.9",
    aura: "nebula",
    repoUrl: "https://github.com/Boxode",
    websiteUrl: "https://getlooma.one",
    command: "gh repo list Boxode --limit 20",
    stack: ["Rust", "Tauri v2", "React Canvas", "Offline-First"],
    metrics: [
      { label: "Core Engine", value: "Rust" },
      { label: "Offline Mode", value: "Native" },
      { label: "Target", value: "Cross-OS" },
    ],
    terminalOutput: [
      "✓ Compiled native Tauri v2 + Rust workspace core",
      "→ Local-first storage · instant cold start",
      "→ Docs · Sheets · Slides unified canvas architecture",
      "READY · Native desktop performance.",
    ],
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    index: "01",
    code: "PRINCIPLE // STANDARDS",
    title: "Built Directly on Web & Native Standards",
    summary:
      "Every Boxode primitive compiles down to semantic HTML, Tailwind CSS v4 tokens, standalone SVGs, WebAssembly, and native Rust binaries—never opaque wrappers.",
    specs: ["Semantic HTML", "0 KB UI Runtime", "MIT / Open Core"],
    accent: "flare" as const,
  },
  {
    index: "02",
    code: "PRINCIPLE // SOVEREIGNTY",
    title: "Local-First & Private by Architecture",
    summary:
      "Software should respect the hardware it runs on. From in-browser WASM inference to local-only BYOK credentials and offline Tauri apps, user files remain on your machine.",
    specs: ["On-Device Compute", "Local BYOK Keys", "0 KB Telemetry"],
    accent: "ion" as const,
  },
  {
    index: "03",
    code: "PRINCIPLE // CRAFT",
    title: "Independent Tools, Shared Quality Bar",
    summary:
      "Each tool stands independently with its own identity, while sharing strict TypeScript, adaptive hardware performance tiers, accessible controls, and zero production CVEs.",
    specs: ["Strict TypeScript", "Adaptive Perf Tiers", "WCAG AA Focus"],
    accent: "nebula" as const,
  },
];

export const ROADMAP_ORBITS = [
  {
    orbit: "ORBIT 01",
    period: "Foundation",
    status: "Live" as const,
    title: "Design Primitives & Iconography",
    description:
      "Shipped DuneUI v2.0 with 600+ Tailwind CSS v4 components and DuneUI Icons with 1,818 sculpted SVG files across 3 visual styles.",
    deliverables: ["DuneUI v2.0", "606 Geometric Glyphs", "Zero-Runtime Docs"],
  },
  {
    orbit: "ORBIT 02",
    period: "Active",
    status: "In Progress" as const,
    title: "ClearCut Studio & BYOK AI",
    description:
      "Expanding ClearCut Studio's in-browser WASM pipeline and integrated Bring-Your-Own-Key multi-provider AI at ccut.app, all processed on-device.",
    deliverables: ["ClearCut WASM v1.2", "Integrated BYOK AI", "Offline PWA"],
  },
  {
    orbit: "ORBIT 03",
    period: "Building",
    status: "In Progress" as const,
    title: "Looma One & Upcoming Apps",
    description:
      "Advancing Looma One's Rust + Tauri v2 engine toward a stable release, and developing the next local-first applications that will join the Boxode ecosystem.",
    deliverables: ["Looma Native Beta", "Docs · Sheets · Slides", "New local-first apps"],
  },
  {
    orbit: "ORBIT 04",
    period: "Next",
    status: "Planned" as const,
    title: "Unified Boxode CLI & Component Registry",
    description:
      "A lightweight CLI (`npx @boxode/cli`) to scaffold DuneUI components, pull individual icons, and bootstrap local-first templates in seconds.",
    deliverables: ["@boxode/cli Alpha", "Registry JSON Spec", "Starter Templates"],
  },
  {
    orbit: "ORBIT 05",
    period: "Horizon",
    status: "Horizon" as const,
    title: "Community Governance & GitHub Sponsors",
    description:
      "Opening public RFCs, maintainer guidelines, and official GitHub Sponsors funding to sustain independent open-source development.",
    deliverables: ["Public RFC Process", "GitHub Sponsors", "Maintainer Program"],
  },
];
