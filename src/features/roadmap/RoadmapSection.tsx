"use client";

import { motion } from "framer-motion";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ROADMAP_ORBITS } from "@/data/ecosystem";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STATUS_STYLE = {
  Live: "border-[rgba(16,185,129,0.38)] bg-[rgba(16,185,129,0.12)] text-[#6EE7B7]",
  "In Progress": "border-[rgba(56,189,248,0.4)] bg-[rgba(56,189,248,0.12)] text-[#7DD3FC]",
  Planned: "border-[rgba(129,140,248,0.38)] bg-[rgba(129,140,248,0.12)] text-[#C4B5FD]",
  Horizon: "border-[var(--border-medium)] bg-[var(--surface)] text-[var(--muted-strong)]",
};

const ORBIT_AURA = {
  Live: "emerald" as const,
  "In Progress": "cyan" as const,
  Planned: "violet" as const,
  Horizon: "neutral" as const,
};

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative z-[var(--z-content)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <SectionHeader
          eyebrow="03 // Mission Log"
          title="Public"
          titleAccent="roadmap."
          description="What is shipped today, what is actively being built, and upcoming milestones including @boxode/cli and GitHub Sponsors."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_ORBITS.map((item, idx) => {
            const isInProgress = item.status === "In Progress";
            return (
              <motion.div
                key={item.orbit}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_ORBITAL }}
              >
                <LiquidGlassCard aura={ORBIT_AURA[item.status]} className="h-full">
                  <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--muted)]">
                          {item.orbit}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs ${STATUS_STYLE[item.status]}`}
                        >
                          {isInProgress && (
                            <span className="relative flex h-2 w-2 items-center justify-center">
                              <span className="animate-radar-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8]" />
                              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                            </span>
                          )}
                          {item.status}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-[var(--text)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                      {item.deliverables.map((del) => (
                        <span
                          key={del}
                          className="rounded-md border border-[var(--border-subtle)] bg-[#04070F] px-2 py-1 font-mono text-xs text-[var(--muted-strong)]"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </LiquidGlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
