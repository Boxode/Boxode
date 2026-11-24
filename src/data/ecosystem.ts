export type ProjectCategory = "all" | "ui-systems" | "local-first";
export type ProjectAura = "cyan" | "emerald" | "violet" | "amber";

export interface EcosystemProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  status: "Active" | "Beta" | "In Orbit";
  license: string;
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
    tagline: "Architectural interface primitives for Tailwind CSS v4",
    description:
      "An open-source collection of 600+ responsive UI components across 60 categories—crafted for engineers who reject generic templates. Zero runtime lock-in, strict semantic HTML, copy-and-paste ready.",
    category: "ui-systems",
    categoryLabel: "UI & Design Systems",
    status: "Active",
    license: "MIT",
    version: "v2.0",
    aura: "cyan",
    featured: true,
    repoUrl: "https://github.com/FabianHermar/DuneUI",
    websiteUrl: "https://duneui.dev",
    command: "git clone https://github.com/FabianHermar/DuneUI.git",
    stack: ["Tailwind CSS v4", "Astro", "TypeScript", "Zero Runtime"],
    metrics: [
      { label: "Components", value: "600+" },
      { label: "Categories", value: "60" },
      { label: "Runtime JS", value: "0 KB" },
    ],
    terminalOutput: [
      "✓ Resolved @boxode/duneui v2.0.0",
      "→ 600 semantic components · 60 architectural categories",
      "→ Tailwind CSS v4 native tokens · zero lock-in",
      "READY · Copy any primitive directly into your codebase.",
    ],
  },
  {
    id: "duneui-icons",
    name: "DuneUI Icons",
    tagline: "Sculpted 24×24 geometric SVG glyph library",
    description:
      "606 precision SVG icons across 16 categories and 3 visual styles (1,818 standalone SVGs) engineered with optical balance, duotone depth, and editorial two-tone accents. Framework agnostic.",
    category: "ui-systems",
    categoryLabel: "UI & Design Systems",
    status: "Active",
    license: "MIT",
    version: "v1.4",
    aura: "amber",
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
    tagline: "Privacy-first WASM image editor & BYOK AI creative studio",
    description:
      "Professional-grade image editing, background removal, and integrated BYOK multi-provider AI generation directly in your browser. Powered by WebAssembly and local inference—zero cloud uploads, zero server-side key storage.",
    category: "local-first",
    categoryLabel: "Local-First & AI Apps",
    status: "Active",
    license: "MIT",
    version: "v1.1",
    aura: "emerald",
    repoUrl: "https://github.com/FabianHermar/clearcut-studio",
    websiteUrl: "https://studio.fabianh.me",
    command: "git clone https://github.com/FabianHermar/clearcut-studio.git",
    stack: ["WebAssembly", "Local AI", "BYOK Studio", "Zero Cloud"],
    metrics: [
      { label: "Cloud Uploads", value: "0 KB" },
      { label: "Inference", value: "Local + BYOK" },
      { label: "Cost", value: "Free OSS" },
    ],
    terminalOutput: [
      "✓ Loaded WASM image pipeline + on-device ONNX runtime",
      "→ Integrated BYOK AI adapters: OpenAI · Gemini · FLUX · SD 3.5",
      "→ Network egress: 0 bytes · API keys isolated in local storage",
      "READY · Local image & AI studio running at 60fps.",
    ],
  },
  {
    id: "looma-one",
    name: "Looma One",
    tagline: "Offline-first productivity suite built with Rust & Tauri v2",
    description:
      "A high-performance, cross-platform document and canvas workspace engineered with a native Rust backend via Tauri v2 and a custom React canvas engine—designed for speed, ownership, and local sovereignty.",
    category: "local-first",
    categoryLabel: "Local-First & AI Apps",
    status: "Beta",
    license: "Open Core",
    version: "v0.9",
    aura: "violet",
    repoUrl: "https://github.com/Boxode",
    websiteUrl: "https://looma.one",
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
      "READY · Native speed with zero subscription lock-in.",
    ],
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    index: "01",
    code: "LAYER // STANDARDS",
    title: "Zero Lock-In Foundations",
    summary:
      "Every Boxode primitive compiles down to clean web standards—semantic HTML, Tailwind CSS v4 tokens, standalone SVGs, WebAssembly, and native Rust binaries.",
    specs: ["Semantic Markup", "Zero Proprietary Runtime", "MIT / Permissive Licenses"],
    accent: "cyan" as const,
  },
  {
    index: "02",
    code: "LAYER // SOVEREIGNTY",
    title: "Local-First & Privacy by Default",
    summary:
      "Software should respect the machine it runs on. From in-browser WASM inference to BYOK AI adapters and offline-first Tauri apps, user data stays local.",
    specs: ["On-Device Compute", "BYOK Credentials", "0 KB Telemetry Egress"],
    accent: "emerald" as const,
  },
  {
    index: "03",
    code: "LAYER // CRAFT",
    title: "Design as Engineering",
    summary:
      "Inspired by the 80/20 branded-house discipline of VoidZero: 80% shared architectural rigor and accessibility, 20% distinctive identity tailored to each tool.",
    specs: ["Strict TypeScript", "60fps Micro-Interactions", "Accessible Primitives"],
    accent: "violet" as const,
  },
];

export const MANIFESTO_PRINCIPLES = [
  {
    number: "01",
    title: "Open by Default, Built to Last",
    body: "Open source is not a marketing funnel—it is durable digital infrastructure. Every repository under Boxode is architected for readability, forkability, and long-term maintainability.",
  },
  {
    number: "02",
    title: "Local-First & User-Owned",
    body: "Modern browsers and personal hardware are extraordinarily fast. We push computation to the edge of your own device with WebAssembly, Rust, and local storage—eliminating unnecessary cloud roundtrips.",
  },
  {
    number: "03",
    title: "Precision Over Bloat",
    body: "We reject heavy abstractions and generic templates. Whether it is a 24×24 geometric SVG glyph or a Rust-backed canvas engine, every byte and pixel must justify its existence.",
  },
  {
    number: "04",
    title: "One Orbit, Independent Tools",
    body: "Like VoidZero unifies the JavaScript toolchain without forcing monoliths, Boxode gives independent open-source projects a shared home, design standard, and sustainable momentum.",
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
    deliverables: ["DuneUI v2.0 Launch", "606 Geometric Glyphs", "Zero-Runtime Docs"],
  },
  {
    orbit: "ORBIT 02",
    period: "Active",
    status: "In Progress" as const,
    title: "Local-First Creative & Productivity Apps",
    description:
      "Expanding ClearCut Studio's WASM pipeline with integrated BYOK multi-provider AI generation, and advancing Looma One's Rust + Tauri v2 canvas architecture.",
    deliverables: ["ClearCut WASM v1.2", "Integrated BYOK AI", "Looma Native Beta"],
  },
  {
    orbit: "ORBIT 03",
    period: "Next",
    status: "Planned" as const,
    title: "Unified Boxode CLI & Component Registry",
    description:
      "A single lightweight CLI (`npx @boxode/cli`) to scaffold DuneUI primitives, install icon sets, and bootstrap local-first templates in seconds.",
    deliverables: ["@boxode/cli Alpha", "Registry JSON Spec", "Starter Templates"],
  },
  {
    orbit: "ORBIT 04",
    period: "Horizon",
    status: "Horizon" as const,
    title: "Open Collective & Community Maintainers",
    description:
      "Opening transparent RFCs, contributor fellowships, and community sponsorships to keep every Boxode tool independent and free forever.",
    deliverables: ["Public RFC Process", "GitHub Sponsors", "Maintainer Program"],
  },
];

export const ECOSYSTEM_METRICS = [
  { value: "600+", label: "UI Primitives", detail: "Tailwind CSS v4 ready" },
  { value: "1,818", label: "SVG Glyphs", detail: "3 sculpted visual styles" },
  { value: "4", label: "Core Projects", detail: "Unified under Boxode" },
  { value: "0 KB", label: "Telemetry Sent", detail: "Privacy-first by default" },
];
