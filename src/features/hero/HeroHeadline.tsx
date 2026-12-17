"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroHeadline() {
  return (
    <div className="max-w-[60rem]">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.06, ease: EASE_ORBITAL }}
        className="mb-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--flare-bright)]"
      >
        <span aria-hidden="true" className="h-px w-10 bg-[var(--flare)]" />
        00 // Launchpad · 4 shipped tools
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12, ease: EASE_ORBITAL }}
        className="text-[clamp(2.6rem,6.8vw,7.6rem)] leading-[0.84] whitespace-nowrap font-black text-[var(--text)]"
      >
        <span className="block">Open-source</span>
        <span className="block">UI primitives</span>
        <span className="block text-[var(--flare)]">&amp; local-first</span>
        <span className="block">
          apps<span className="text-[var(--flare)]">.</span>
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.24, ease: EASE_ORBITAL }}
        className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-[var(--muted-strong)] sm:text-lg"
      >
        DuneUI components, 1,818 geometric SVGs, an in-browser WASM image editor, and an offline
        Rust suite—open source and ready to use today.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.32, ease: EASE_ORBITAL }}
        className="mt-9 flex flex-wrap items-center gap-3"
      >
        <a
          href="https://ccut.app"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-sm)] bg-[var(--flare)] px-6 text-sm font-semibold text-[#060608] transition-all hover:bg-[var(--flare-bright)] hover:shadow-[0_0_44px_-6px_rgba(255,90,31,0.8)]"
        >
          <span>Try ClearCut Studio</span>
          <ArrowUpRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <a
          href="https://duneui.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--border-bright)] px-6 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--flare)] hover:text-[var(--flare-bright)]"
        >
          <span>Browse DuneUI</span>
          <ArrowUpRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <Link
          href="#projects"
          className="inline-flex h-12 items-center gap-2 px-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
        >
          <span>Explore projects</span>
          <ArrowDown size={14} />
        </Link>
      </motion.div>
    </div>
  );
}
