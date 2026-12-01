"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Radio } from "lucide-react";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroHeadline() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.06, ease: EASE_ORBITAL }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.28)] bg-[rgba(56,189,248,0.08)] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-[var(--cyan-bright)] backdrop-blur-md"
      >
        <Radio size={12} className="text-[var(--cyan)]" />
        <span>00 // Launchpad · 4 Shipped Tools</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.12, ease: EASE_ORBITAL }}
        className="font-display text-balance text-[2.15rem] leading-[1.08] font-bold tracking-[-0.04em] text-[var(--text)] sm:text-6xl lg:text-[4.45rem] lg:leading-[1.04]"
      >
        Open-source UI primitives and{" "}
        <span className="relative inline-block pb-[0.1em] sm:whitespace-nowrap">
          <em className="font-serif text-[1.12em] font-normal italic bg-gradient-to-r from-[#FFFFFF] via-[#BAE6FD] to-[#38BDF8] bg-clip-text pr-[0.06em] text-transparent">
            local-first apps.
          </em>
          <svg
            viewBox="0 0 320 26"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[0.12em] left-0 h-[0.26em] w-full overflow-visible"
          >
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.2, delay: 0.45, ease: EASE_ORBITAL }}
              d="M6 19 C 78 5, 224 4, 314 16"
              stroke="url(#boxodeOrbitArc)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="boxodeOrbitArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#BAE6FD" stopOpacity="1" />
                <stop offset="100%" stopColor="#818CF8" stopOpacity="0.85" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.22, ease: EASE_ORBITAL }}
        className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-[var(--muted-strong)] sm:text-lg lg:text-xl"
      >
        DuneUI components, 1,818 geometric SVGs, an in-browser WASM image editor, and an offline
        Rust suite—open source and ready to use today.
      </motion.p>

      {/* Product-first Primary & Secondary CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3, ease: EASE_ORBITAL }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
      >
        <a
          href="https://ccut.app"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-12 items-center gap-2 rounded-full bg-[var(--text)] px-7 text-sm font-medium text-[#04060C] transition-all hover:bg-white hover:shadow-[0_0_38px_-4px_rgba(56,189,248,0.75)]"
        >
          <span>Try ClearCut Studio</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <a
          href="https://duneui.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-cyan)] bg-[rgba(56,189,248,0.12)] px-6 text-sm font-medium text-[var(--cyan-bright)] backdrop-blur-md transition-colors hover:bg-[rgba(56,189,248,0.2)]"
        >
          <span>Browse DuneUI</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <Link
          href="#projects"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-medium)] bg-[#070E1E]/80 px-6 text-sm font-medium text-[var(--text)] backdrop-blur-md transition-colors hover:border-[var(--border-cyan)] hover:bg-[#0B152C]"
        >
          <span>Explore Projects</span>
          <ArrowDown size={14} />
        </Link>
      </motion.div>
    </div>
  );
}
