"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function IncubatorCard() {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: 0.24, ease: EASE_ORBITAL }}
      className="lg:col-span-1"
    >
      <LiquidGlassCard aura="neutral" className="h-full">
        <div className="flex h-full flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]">
              <Sparkles size={11} className="text-[var(--cyan)]" />
              <span>Incubator</span>
            </div>

            <div className="relative mt-5 flex h-32 items-center justify-center overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[#040710]">
              <div className="orbital-grid absolute inset-0 opacity-40" />
              <div className="relative flex h-16 w-16 items-center justify-center">
                <span className="animate-radar-ping absolute inset-0 rounded-full border border-[#38BDF8]/50" />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-cyan)] bg-[#081427] font-mono text-[0.62rem] text-[var(--cyan-bright)]">
                  CLI
                </span>
              </div>
            </div>

            <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em] text-[var(--text)]">
              Next in Orbit
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
              We are designing a unified{" "}
              <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono text-xs text-[var(--cyan-bright)]">
                @boxode/cli
              </code>{" "}
              registry and new local-first developer utilities. Have an RFC or open-source idea?
            </p>
          </div>

          <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
            <a
              href="https://github.com/Boxode"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-between rounded-lg border border-[var(--border-medium)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--border-cyan)] hover:bg-[var(--surface-hover)]"
            >
              <span className="inline-flex items-center gap-2">
                <Layers size={14} className="text-[var(--cyan)]" />
                Propose a project on GitHub
              </span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </LiquidGlassCard>
    </motion.div>
  );
}
