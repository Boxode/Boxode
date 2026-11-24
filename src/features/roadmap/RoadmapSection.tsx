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
      className="relative z-[var(--z-content)] border-t border-[var(--border-subtle)] bg-[#050811]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <SectionHeader
          eyebrow="Mission Log // 04"
          title="Charting the"
          titleAccent="orbital roadmap."
          description="Transparent milestones across our open-source constellation—from architectural UI foundations to native local-first tools and our upcoming unified CLI."
          align="center"
        />

        <div className="relative mt-16">
          {/* Central Aerospace Trajectory Spine on md+ */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-1/2 top-4 hidden w-px -translate-x-1/2 bg-gradient-to-b from-[#10B981]/60 via-[#38BDF8]/50 to-white/10 md:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-8">
            {ROADMAP_ORBITS.map((item, idx) => {
              const isInProgress = item.status === "In Progress";
              return (
                <motion.div
                  key={item.orbit}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: idx * 0.09, ease: EASE_ORBITAL }}
                  className={idx % 2 === 1 ? "md:mt-10" : ""}
                >
                  <LiquidGlassCard aura={ORBIT_AURA[item.status]} className="h-full">
                    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                            {item.orbit} · {item.period}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] ${STATUS_STYLE[item.status]}`}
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

                        <h3 className="mt-4 text-xl font-medium tracking-[-0.02em] text-[var(--text)]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                        {item.deliverables.map((del) => (
                          <span
                            key={del}
                            className="rounded-md border border-[var(--border-subtle)] bg-[#04070F] px-2.5 py-1 font-mono text-[0.66rem] text-[var(--muted-strong)]"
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
      </div>
    </section>
  );
}
