export const CONTRIBUTE_WORKFLOW = [
  {
    step: "01",
    title: "Fork & Clone Repository",
    description:
      "Fork the target repository on GitHub and clone it locally using `gh` or standard `git`.",
    command: "gh repo fork FabianHermar/DuneUI --clone",
  },
  {
    step: "02",
    title: "Create a Descriptive Branch",
    description:
      "Follow conventional branch prefixes (`feat/`, `fix/`, `docs/`, `perf/`) to keep history clean.",
    command: "git checkout -b feat/accessible-command-dialog",
  },
  {
    step: "03",
    title: "Run Typecheck, Tests & Build",
    description:
      "Every Boxode project uses `pnpm`. Confirm strict TypeScript and production builds pass before pushing.",
    command: "pnpm install && pnpm typecheck && pnpm build",
  },
  {
    step: "04",
    title: "Open a Pull Request",
    description:
      "Link any related issue, include screenshots for UI changes, and describe trade-offs clearly.",
    command: "gh pr create --fill",
  },
];

export const REPO_MATRIX = [
  {
    name: "DuneUI",
    stack: "Astro · Tailwind CSS v4 · TS",
    goodFirst: "New responsive component primitives, a11y refinements, keyboard navigation",
    repoUrl: "https://github.com/FabianHermar/DuneUI",
    issuesUrl: "https://github.com/FabianHermar/DuneUI/issues",
  },
  {
    name: "DuneUI Icons",
    stack: "24×24 SVG · 3 Visual Styles",
    goodFirst: "New domain-specific glyphs following the 24×24 optical keyline grid",
    repoUrl: "https://github.com/FabianHermar/neoicons",
    issuesUrl: "https://github.com/FabianHermar/neoicons/issues",
  },
  {
    name: "ClearCut Studio",
    stack: "Next.js · WebAssembly · BYOK AI",
    goodFirst: "WASM memory optimizations, canvas export formats, AI provider adapters",
    repoUrl: "https://github.com/FabianHermar/clearcut-studio",
    issuesUrl: "https://github.com/FabianHermar/clearcut-studio/issues",
  },
  {
    name: "Looma One",
    stack: "Rust · Tauri v2 · React Canvas",
    goodFirst: "Offline document engine tests, keyboard shortcuts, cross-OS polish",
    repoUrl: "https://github.com/Boxode",
    issuesUrl: "https://github.com/Boxode",
  },
];

export const PR_CHECKLIST = [
  {
    lead: "Minimal, Focused Diffs",
    detail:
      "Keep pull requests scoped to one bug fix or feature so maintainers can review and merge quickly.",
  },
  {
    lead: "Strict TypeScript & Zero Warnings",
    detail:
      "Avoid `any` escape hatches; run `pnpm typecheck` and `pnpm build` locally before opening your PR.",
  },
  {
    lead: "Adaptive Performance & Reduced Motion",
    detail:
      "Any new animation must respect `prefers-reduced-motion` and avoid unpaused off-screen `requestAnimationFrame` loops.",
  },
  {
    lead: "Reproducible Bug Reports",
    detail:
      "When filing an issue, include browser/OS version, exact reproduction steps, screenshots, and console errors.",
  },
];
