"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Single-string status rail (no duplicated hidden/visible spans in the DOM).
 */
export function HeroTelemetryRail() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE_ORBITAL }}
      className="mb-12 hidden flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[#050914]/85 px-4 py-2.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl lg:flex"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.11em]">
        <span className="inline-flex shrink-0 items-center gap-2 font-semibold text-[var(--emerald-bright)]">
          <span
            aria-hidden="true"
            className="orbital-beacon h-2 w-2 rounded-full bg-[var(--emerald)]"
          />
          <span>Open-Source Collective</span>
        </span>
        <span
          aria-hidden="true"
          className="hidden h-3.5 w-px bg-[var(--border-medium)] sm:inline-block"
        />
        <span className="text-[var(--muted-strong)]">MIT &amp; Open Core · Local-First</span>
      </div>

      <div className="flex items-center gap-2">
        <a
          href="https://duneui.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-8 items-center gap-1.5 rounded-[6px] bg-[var(--text)] px-3 font-mono text-xs font-medium text-[#04060C] transition-colors hover:bg-white"
        >
          <span>Browse DuneUI</span>
          <ArrowUpRight
            size={12}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
        <a
          href="https://github.com/Boxode"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[var(--border-medium)] bg-[#0D162B] px-3 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan-bright)]"
        >
          <GitHubIcon size={13} />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </motion.div>
  );
}
