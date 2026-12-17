"use client";

import { useEffect, useRef, useState } from "react";
import { Cpu, ShieldCheck, Sparkles } from "lucide-react";
import { InstrumentPanel } from "@/components/ui/InstrumentPanel";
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
      className="relative z-[var(--z-content)] bg-[#0b0a0e] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <SectionHeader
          eyebrow="02 // Core Architecture"
          title="Own every line"
          titleAccent="and every file."
          description="Copy components directly into your repo, run image pipelines locally in WebAssembly, and store offline documents in open formats—no accounts, no proprietary runtimes, no cloud lock-in."
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const Icon = LAYER_ICONS[index];
              const isSelected = activeLayer === index;
              return (
                <button
                  key={layer.index}
                  type="button"
                  onClick={() => handleSelect(index)}
                  aria-expanded={isSelected}
                  className="group relative grid grid-cols-[auto_1fr] gap-x-6 border-t border-[var(--border-medium)] py-6 text-left last:border-b sm:gap-x-10 sm:py-8"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -top-px h-[2px] origin-left bg-[var(--flare)] transition-transform duration-500 ease-[var(--ease-orbital)] ${
                      isSelected ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <span
                    className={`font-display text-6xl leading-[0.8] font-black transition-colors sm:text-8xl ${
                      isSelected ? "text-[var(--flare)]" : "text-[var(--border-bright)]"
                    }`}
                  >
                    {layer.index}
                  </span>
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[var(--muted)]">
                          {layer.code}
                        </div>
                        <h3
                          className={`mt-1 text-[1.9rem] leading-[0.95] font-extrabold transition-colors sm:text-[2.6rem] ${
                            isSelected ? "text-[var(--text)]" : "text-[var(--muted-strong)] group-hover:text-[var(--text)]"
                          }`}
                        >
                          {layer.title}
                        </h3>
                      </div>
                      <Icon
                        size={20}
                        className={isSelected ? "text-[var(--flare)]" : "text-[var(--muted)]"}
                      />
                    </div>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-orbital)] ${
                        isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted-strong)]">
                          {layer.summary}
                        </p>
                        <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--muted)]">
                          {layer.specs.join("  /  ")}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <InstrumentPanel aura={ARCHITECTURE_LAYERS[activeLayer].accent} className="h-full">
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
                      className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,201,176,0.9)]"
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
                  <span className="inline-flex items-center gap-1.5 text-[var(--flare-bright)]">
                    <span className="orbital-beacon-flare h-1.5 w-1.5 rounded-full bg-[var(--flare)]" />
                    Layer {ARCHITECTURE_LAYERS[activeLayer].index}
                  </span>
                </div>

                <div className="relative z-10">
                  <OrbitalGyroscopeCore activeLayer={activeLayer} />
                </div>

                <div className="relative z-10 rounded-[12px] border border-[rgba(239,234,224,0.14)] bg-[#09080b]/82 p-4 font-mono text-xs backdrop-blur-md">
                  <div className="flex items-center justify-between text-[var(--muted)]">
                    <span>{ARCHITECTURE_LAYERS[activeLayer].code}</span>
                    <span className="text-[var(--ion-bright)]">Active</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-[var(--text)]">
                    {ARCHITECTURE_LAYERS[activeLayer].title}
                  </p>
                </div>
              </div>
            </InstrumentPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
