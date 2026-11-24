"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MANIFESTO_PRINCIPLES } from "@/data/ecosystem";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
const COORD_TAGS = ["01.OPEN", "02.LOCAL", "03.CRAFT", "04.ORBIT"];

export function ManifestoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative z-[var(--z-content)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Manifesto // 03"
                title="Why we build"
                titleAccent="in the open."
                description="Software shouldn't trap you behind opaque clouds, bloated dependencies, or disposable templates. Boxode exists to craft tools that feel enduring, fast, and unmistakably yours."
              />

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, ease: EASE_ORBITAL }}
                className="liquid-glass mt-8 rounded-[var(--radius-md)] p-5 sm:p-6"
              >
                <p className="font-serif text-xl italic leading-relaxed text-[var(--text)]">
                  &ldquo;Great open-source ecosystems aren&rsquo;t built by accident—they emerge
                  when design craft, performance, and developer autonomy orbit the same core.&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span>Boxode Open-Source Division</span>
                  <span className="text-[var(--cyan-bright)]">BUILT IN PUBLIC</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Swiss Ledger with Scroll-Driven Orbital Laser Spine */}
          <div className="relative pl-6 sm:pl-9 lg:col-span-7">
            {/* Static Rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 w-px bg-[var(--border-subtle)]"
            />
            {/* Animated Scroll-Driven Plasma Beam */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY }}
              className="absolute bottom-2 left-0 top-2 w-[2px] origin-top bg-gradient-to-b from-[#38BDF8] via-[#7DD3FC] to-[#818CF8] shadow-[0_0_14px_rgba(56,189,248,0.8)]"
            />

            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {MANIFESTO_PRINCIPLES.map((principle, idx) => (
                <motion.article
                  key={principle.number}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_ORBITAL }}
                  className="group relative grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-[var(--surface)] sm:grid-cols-12 sm:px-5"
                >
                  {/* Node marker along the scroll spine */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-9 h-2.5 w-2.5 rounded-full border border-[#7DD3FC] bg-[#04060C] shadow-[0_0_10px_rgba(56,189,248,0.75)] transition-transform duration-300 group-hover:scale-125 sm:-left-[41px]"
                  />

                  <div className="flex flex-col gap-1 sm:col-span-3">
                    <span className="font-mono text-base font-semibold text-[var(--cyan-bright)]">
                      {principle.number}
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                      COORD // {COORD_TAGS[idx]}
                    </span>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-[var(--text)]">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base">
                      {principle.body}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
