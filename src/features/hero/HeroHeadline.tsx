"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Radio } from "lucide-react";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroHeadline() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.08, ease: EASE_ORBITAL }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.28)] bg-[rgba(56,189,248,0.08)] px-3.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)] backdrop-blur-md"
      >
        <Radio size={12} className="animate-pulse text-[var(--cyan)]" />
        <span>THE OPEN-SOURCE COLLECTIVE · 4 PROJECTS IN ORBIT</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, delay: 0.14, ease: EASE_ORBITAL }}
        className="font-display text-balance text-4xl font-bold tracking-[-0.04em] text-[var(--text)] sm:text-6xl lg:text-[4.55rem] lg:leading-[1.03]"
      >
        Open-source software built for the{" "}
        <span className="relative inline-block whitespace-nowrap pb-[0.1em]">
          <em className="font-serif text-[1.12em] font-normal italic bg-gradient-to-r from-[#FFFFFF] via-[#BAE6FD] to-[#38BDF8] bg-clip-text pr-[0.06em] text-transparent">
            next orbit.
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
              transition={{ duration: 1.3, delay: 0.55, ease: EASE_ORBITAL }}
              d="M6 19 C 78 5, 224 4, 314 16"
              stroke="url(#boxodeOrbitArc)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.45 }}
              transition={{ duration: 1.4, delay: 0.72, ease: EASE_ORBITAL }}
              d="M18 22 C 96 12, 234 11, 304 20"
              stroke="#818CF8"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="4 6"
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
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.26, ease: EASE_ORBITAL }}
        className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-[var(--muted-strong)] sm:text-lg lg:text-xl"
      >
        Boxode is an independent open-source division crafting architectural UI primitives,
        local-first applications, and privacy-respecting creative tools—engineered with aerospace
        precision and zero lock-in.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.36, ease: EASE_ORBITAL }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
      >
        <Link
          href="#ecosystem"
          className="group relative inline-flex h-12 items-center gap-2.5 overflow-hidden rounded-full bg-[var(--text)] px-7 text-sm font-medium text-[#04060C] transition-all hover:bg-white hover:shadow-[0_0_38px_-4px_rgba(56,189,248,0.75)]"
        >
          <span className="relative z-10">Explore Constellation</span>
          <ArrowRight
            size={15}
            className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>

        <Link
          href="#manifesto"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-medium)] bg-[#070E1E]/80 px-7 text-sm font-medium text-[var(--text)] backdrop-blur-md transition-all hover:border-[var(--border-cyan)] hover:bg-[#0B152C]"
        >
          <span>Read the Manifesto</span>
        </Link>
      </motion.div>
    </div>
  );
}
