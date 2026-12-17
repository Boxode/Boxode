"use client";

import { motion } from "framer-motion";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Slim mission-status strip above the headline. */
export function HeroTelemetryRail() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_ORBITAL }}
      className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--muted)]"
    >
      <span className="inline-flex items-center gap-2 text-[var(--ion-bright)]">
        <span aria-hidden="true" className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--ion)]" />
        Mission 003 · Systems nominal
      </span>
      <span aria-hidden="true" className="hidden h-3 w-px bg-[var(--border-medium)] sm:inline-block" />
      <span>Open-source collective</span>
      <span aria-hidden="true" className="hidden h-3 w-px bg-[var(--border-medium)] sm:inline-block" />
      <span>MIT &amp; Open Core · Local-first</span>
    </motion.div>
  );
}
