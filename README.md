<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/svg/WLWT.svg">
  <source media="(prefers-color-scheme: light)" srcset="public/svg/BLWT.svg">
  <img src="public/svg/BLWT.svg" alt="Boxode" width="280">
</picture>

<br>

**Open-source UI primitives & local-first apps.**

The official website and public design system of the Boxode open-source collective.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Three.js](https://img.shields.io/badge/three.js-0.187-000000?style=flat-square&logo=threedotjs)](https://threejs.org)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)

[Overview](#overview) · [Features](#features) · [Tech stack](#tech-stack) · [Getting started](#getting-started) · [Architecture](#architecture) · [Security](#security) · [Roadmap](#roadmap)

</div>

---

## Overview

Boxode is an open-source collective building developer tooling and desktop software that runs on your own machine. This repository contains the **public web presence** of the project: the product showcase, live component demos, documentation of the brand system, engineering blog, and community entry points.

The site is designed around a *"Deep Field / Flight Manual"* visual language: a warm obsidian void, a single flare-orange accent, condensed display typography and instrument-style panels, all rendered with a real-time WebGL hero.

### Ecosystem presented on the site

| Project | Description |
| --- | --- |
| **DuneUI** | Semantic Tailwind CSS v4 component library: copy the markup, zero JS runtime. |
| **DuneUI Icons** | 1,818 geometric SVG glyphs across three visual styles. |
| **ClearCut Studio** | In-browser WASM image editor with bring-your-own-key AI tooling. |
| **Looma One** | Offline-first desktop productivity suite built with Rust and Tauri. |

## Features

- **Real-time WebGL hero**: procedural gas-giant shader, atmosphere, orbiting satellites and a reactive starfield (three.js), with adaptive quality tiers and `prefers-reduced-motion` support.
- **Interactive project demos**: each product has a working in-browser micro-demo (component playground, icon browser, before/after editor, mini productivity suite), not static screenshots.
- **Live telemetry**: GitHub-backed project metrics and a UTC mission clock.
- **Public roadmap**: five-orbit flight plan from design primitives to community governance.
- **Engineering blog** with typed, file-based articles.
- **Brand kit** page documenting palette, typography, tokens and usage guidelines.
- **Dynamic Open Graph / Twitter images** generated at build time.
- **Accessibility-first**: skip link, semantic landmarks, keyboard-navigable controls and reduced-motion fallbacks.
- **Hardened by default**: strict security headers and no `X-Powered-By` disclosure.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, `tw-animate-css` |
| Language | TypeScript 7 |
| Motion & 3D | framer-motion, three.js |
| Icons | lucide-react |
| Typography | IBM Plex Sans / Mono, Big Shoulders, Unbounded (via `next/font`) |
| Tooling | pnpm, Prettier, ESLint |

## Getting started

### Prerequisites

- **Node.js** 20.9 or later
- **pnpm** 9 or later

### Installation

```bash
git clone https://github.com/Boxode/Boxode.git
cd Boxode
pnpm install
```

### Development

```bash
pnpm dev
```

The site is served at <http://localhost:3000>.

### Production build

```bash
pnpm build
pnpm start
```

### Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server (Turbopack). |
| `pnpm build` | Create an optimized production build. |
| `pnpm start` | Serve the production build. |
| `pnpm typecheck` | Run the TypeScript compiler without emitting. |
| `pnpm lint` | Run the linter. |
| `pnpm format` / `pnpm format:check` | Format or verify formatting with Prettier. |
| `pnpm audit:security` | Audit dependencies (moderate severity and above). |

> **Note:** this project uses a recent Next.js release with breaking changes. Consult the bundled documentation in `node_modules/next/dist/docs/` before changing framework-level code.

## Architecture

```text
src/
├── app/            Routes (App Router), global styles, OG/Twitter image generators
│   ├── about/  blog/  branding/  contact/  privacy/  security/  terms/
├── components/ui/  Shared primitives (PageShell, SectionHeader, InstrumentPanel…)
├── features/       Self-contained page sections
│   ├── hero/          Headline, telemetry rail, WebGL scene (three/)
│   ├── ecosystem/     Project cards, interactive demos, constellation orrery
│   ├── architecture/  Platform principles + gyroscope visual
│   ├── telemetry/     Live metrics ledger
│   ├── roadmap/       Orbit-based flight plan
│   ├── community/     Quickstart, contribution paths
│   ├── blog/  branding/  contribute/  layout/
├── data/           Typed content: ecosystem, roadmap, branding, blog, legal
├── lib/            Utilities (GitHub telemetry, quality tiers, hooks)
├── providers/      Application-level React providers
└── styles/         Design tokens (tokens.css)
```

**Design principles**

- **Content is data.** Copy, metrics, roadmap and blog posts live in typed modules under `src/data/`, separate from presentation.
- **Features own their UI.** Each section under `src/features/` is self-contained and composed on the page.
- **Tokens first.** Colors, radii and layout constants are CSS custom properties in `src/styles/tokens.css`; components consume tokens rather than literals.
- **Progressive enhancement.** Heavy visuals degrade through quality tiers and respect reduced-motion preferences.

## Design system

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#060608` | Obsidian background |
| `--text` | `#efeae0` | Primary text |
| `--flare` | `#ff5a1f` | Primary accent |
| `--ion` | `#b8f23b` | Success / signal |
| `--nebula` | `#c86bff` | Secondary accent |
| `--solar` | `#ffc93c` | Highlight |

Full palette, typography and usage rules are documented on the `/branding` page.

## Security

Responses ship with the following headers (see [`next.config.ts`](next.config.ts)):

- `Strict-Transport-Security` (2 years, `includeSubDomains`, `preload`)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` disabling camera, microphone, geolocation and FLoC

To report a vulnerability, see the project's [security page](src/app/security) and avoid opening public issues for sensitive reports.

## Roadmap

| Orbit | Focus | Status |
| --- | --- | --- |
| 01 | Design primitives & iconography | Live |
| 02 | ClearCut Studio & BYOK AI | In progress |
| 03 | Looma One & upcoming apps | In progress |
| 04 | Unified Boxode CLI & component registry | Planned |
| 05 | Community governance & GitHub Sponsors | Horizon |

## Contributing

Contributions are welcome.

1. Fork the repository and create a branch: `git checkout -b feat/short-description`
2. Make your change, then run `pnpm typecheck` and `pnpm format:check`.
3. Open a pull request describing the motivation and the visual or behavioral impact (screenshots help for UI changes).

## License

Boxode's open-source projects are released under permissive terms. A `LICENSE` file has not yet been added to this repository; add one before redistributing the source.

---

<div align="center">

Built in the open by the **Boxode** collective.

</div>
