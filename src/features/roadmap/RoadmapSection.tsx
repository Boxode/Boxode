"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ROADMAP_ORBITS } from "@/data/ecosystem";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STATUS_LABEL = {
  Live: "text-[var(--ion-bright)]",
  "In Progress": "text-[var(--flare-bright)]",
  Planned: "text-[var(--nebula-bright)]",
  Horizon: "text-[var(--muted-strong)]",
};

function Waypoint({ status }: { status: keyof typeof STATUS_LABEL }) {
  if (status === "Live")
    return <span className="block h-4 w-4 rounded-full bg-[var(--ion)] shadow-[0_0_16px_rgba(184,242,59,0.7)]" />;
  if (status === "In Progress")
    return (
      <span className="relative flex h-4 w-4 items-center justify-center">
        <span className="animate-radar-ping absolute inline-flex h-full w-full rounded-full bg-[var(--flare)]" />
        <span className="relative block h-4 w-4 rounded-full bg-[var(--flare)]" />
      </span>
    );
  if (status === "Planned")
    return <span className="block h-4 w-4 rounded-full border-2 border-[var(--nebula)] bg-[var(--bg)]" />;
  return <span className="block h-4 w-4 rounded-full border border-dashed border-[var(--muted)] bg-[var(--bg)]" />;
}

/** The roadmap as a flight plan: one trajectory line, four waypoints. */
export function RoadmapSection() {
  return (
    <section id="roadmap" className="relative z-[var(--z-content)] py-20 sm:py-28">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <SectionHeader
          eyebrow="03 // Mission Log"
          title="Public"
          titleAccent="roadmap."
          description="What is shipped today, what is actively being built, and upcoming milestones including @boxode/cli and GitHub Sponsors."
        />

        <div className="relative mt-16">
          {/* Trajectory: solid through completed legs, dashed beyond */}
          <div
            aria-hidden="true"
            className="absolute top-[7px] right-0 left-0 hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(90deg, var(--ion) 0%, var(--flare) 30%, var(--flare) 50%, transparent 50%) top / 100% 1px no-repeat, repeating-linear-gradient(90deg, var(--border-bright) 0 6px, transparent 6px 12px) top / 100% 1px no-repeat",
            }}
          />
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[7px] w-px bg-[var(--border-medium)] lg:hidden"
          />

          <ol className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-6">
            {ROADMAP_ORBITS.map((item, idx) => (
              <motion.li
                key={item.orbit}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_ORBITAL }}
                className="relative pl-10 lg:pl-0"
              >
                <div className="absolute top-0 left-0 lg:static">
                  <Waypoint status={item.status} />
                </div>

                <div className="lg:mt-7">
                  <div className="flex flex-col gap-1 font-mono text-[0.66rem] uppercase tracking-[0.16em]">
                    <span className="text-[var(--muted)]">
                      {item.orbit} · {item.period}
                    </span>
                    <span className={STATUS_LABEL[item.status]}>{item.status}</span>
                  </div>

                  <h3 className="mt-4 text-[1.7rem] leading-[0.95] font-extrabold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>

                  <ul className="mt-5 border-t border-[var(--border-subtle)]">
                    {item.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] py-2 font-mono text-xs text-[var(--muted-strong)]"
                      >
                        <span aria-hidden="true" className="text-[var(--flare)]">
                          +
                        </span>
                        {del}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
