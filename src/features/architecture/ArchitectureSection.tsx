"use client";

import { useEffect, useRef, useState } from "react";
import { Cpu, ShieldCheck, Sparkles } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ARCHITECTURE_LAYERS } from "@/data/ecosystem";
import { LAYER_THEME, OBSERVATORY_STARS } from "./gyro-themes";
import { OrbitalGyroscopeCore } from "./OrbitalGyroscopeCore";

const LAYER_ICONS = [Cpu, ShieldCheck, Sparkles];

/**
 * Consolidated Principles & Architecture section (merges previous Architecture + Manifesto
 * into one focused section, featuring our single prominent ownership statement).
 */
export function ArchitectureSection() {
  const [activeLayer, setActiveLayer] = useState(0);
  const autoCycleRef = useRef(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (autoCycleRef.current && !document.hidden) {
        setActiveLayer((prev) => (prev + 1) % ARCHITECTURE_LAYERS.length);
      }
    }, 5600);
    return () => window.clearInterval(timer);
  }, []);

  function handleSelect(index: number) {
    autoCycleRef.current = false;
    setActiveLayer(index);
  }

  return (
    <section
      id="principles"
      className="relative z-[var(--z-content)] border-y border-[var(--border-subtle)] bg-[#050811]/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <SectionHeader
          eyebrow="02 // Core Architecture"
          title="Own every line"
          titleAccent="and every file."
          description="Copy components directly into your repo, run image pipelines locally in WebAssembly, and store offline documents in open formats—no accounts, no proprietary runtimes, no cloud lock-in."
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3.5 lg:col-span-7">
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const Icon = LAYER_ICONS[index];
              const isSelected = activeLayer === index;
              return (
                <button
                  key={layer.index}
                  type="button"
                  onClick={() => handleSelect(index)}
                  className={`group text-left transition-all duration-300 ${
                    isSelected ? "scale-[1.005]" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <LiquidGlassCard
                    aura={isSelected ? layer.accent : "neutral"}
                    interactive={false}
                    className={isSelected ? "bg-[#091225]/95" : "bg-[#060A14]/65"}
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-medium)] bg-[var(--surface)] text-[var(--cyan-bright)]">
                            <Icon size={18} />
                          </span>
                          <div>
                            <div className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                              {layer.code}
                            </div>
                            <h3 className="text-lg font-bold text-[var(--text)]">
                              {layer.title}
                            </h3>
                          </div>
                        </div>
                        <span className="font-mono text-xs text-[var(--cyan-bright)]">
                          {layer.index}
                        </span>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-[var(--muted-strong)]">
                        {layer.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {layer.specs.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-md border border-[var(--border-subtle)] bg-[#04070F] px-2.5 py-1 font-mono text-xs text-[var(--muted-strong)]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </LiquidGlassCard>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <LiquidGlassCard aura={ARCHITECTURE_LAYERS[activeLayer].accent} className="h-full">
              <div
                className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden p-6 transition-[background] duration-700 sm:p-7"
                style={{ background: LAYER_THEME[activeLayer].nebula }}
              >
                <div
                  aria-hidden="true"
                  className="orbital-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(circle_at_50%_48%,#000_32%,transparent_88%)]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {OBSERVATORY_STARS.map((s, idx) => (
                    <span
                      key={idx}
                      className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(186,230,253,0.9)]"
                      style={{
                        top: s.top,
                        left: s.left,
                        width: `${s.size}px`,
                        height: `${s.size}px`,
                        opacity: s.opacity,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-strong)]">
                  <span>Orbital Core</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--cyan-bright)]">
                    <span className="orbital-beacon-cyan h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
                    Layer {ARCHITECTURE_LAYERS[activeLayer].index}
                  </span>
                </div>

                <div className="relative z-10">
                  <OrbitalGyroscopeCore activeLayer={activeLayer} />
                </div>

                <div className="relative z-10 rounded-[12px] border border-[rgba(237,241,247,0.14)] bg-[#040814]/82 p-4 font-mono text-xs backdrop-blur-md">
                  <div className="flex items-center justify-between text-[var(--muted)]">
                    <span>{ARCHITECTURE_LAYERS[activeLayer].code}</span>
                    <span className="text-[var(--emerald-bright)]">Active</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-[var(--text)]">
                    {ARCHITECTURE_LAYERS[activeLayer].title}
                  </p>
                </div>
              </div>
            </LiquidGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
