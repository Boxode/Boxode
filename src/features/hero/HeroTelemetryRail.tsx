"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useClipboard } from "@/lib/use-clipboard";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroTelemetryRail() {
  const { copiedKey, copy } = useClipboard();

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_ORBITAL }}
      className="mb-12 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[#050914]/80 px-3.5 py-2.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-4"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[var(--emerald-bright)]">
          <span
            aria-hidden="true"
            className="orbital-beacon h-2 w-2 rounded-full bg-[var(--emerald)]"
          />
          <span>OPEN-SOURCE DIVISION</span>
        </span>
        <span
          aria-hidden="true"
          className="hidden h-3.5 w-px bg-[var(--border-medium)] sm:inline-block"
        />
        <span className="truncate font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--muted-strong)]">
          <span className="sm:hidden">MIT · ZERO LOCK-IN</span>
          <span className="hidden sm:inline">
            MIT &amp; OPEN CORE · LOCAL-FIRST · ZERO LOCK-IN · SECTOR 00
          </span>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => copy("gh repo list Boxode", "rail")}
          className="inline-flex h-8 items-center gap-2 rounded-[5px] border border-[var(--border-subtle)] bg-[#091020] px-2.5 font-mono text-[0.68rem] text-[var(--muted-strong)] transition-colors hover:border-[var(--border-cyan)] hover:text-[var(--text)]"
        >
          <span className="text-[var(--cyan)]">$</span>
          <span>gh repo list Boxode</span>
          {copiedKey === "rail" ? (
            <Check size={12} className="text-[var(--emerald-bright)]" />
          ) : (
            <Copy size={12} className="opacity-70" />
          )}
        </button>
        <a
          href="https://github.com/Boxode"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-8 items-center gap-1.5 rounded-[5px] border border-[var(--border-medium)] bg-[#0D162B] px-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--text)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan-bright)]"
        >
          <GitHubIcon size={13} />
          <span className="hidden sm:inline">boxode.org</span>
          <ArrowUpRight
            size={12}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </motion.div>
  );
}
