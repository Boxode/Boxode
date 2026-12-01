"use client";

import { useEffect, useState } from "react";

const SECTORS = [
  { id: "overview", code: "00", label: "Overview", spaceTag: "Launchpad" },
  { id: "projects", code: "01", label: "Projects", spaceTag: "Constellation" },
  { id: "principles", code: "02", label: "Principles", spaceTag: "Core Architecture" },
  { id: "roadmap", code: "03", label: "Roadmap", spaceTag: "Mission Log" },
  { id: "contribute", code: "04", label: "Contribute", spaceTag: "Orbital Dock" },
];

/**
 * Aerospace HUD navigation rail fixed on 2xl+ screens.
 * Uses functional labels as primary text and the space metaphor as secondary HUD detail.
 */
export function OrbitalTelemetryRail() {
  const [activeSector, setActiveSector] = useState("overview");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollPct(pct);

      const viewportCenter = window.scrollY + window.innerHeight * 0.4;
      let current = "overview";

      for (const sector of SECTORS) {
        const el = document.getElementById(sector.id);
        if (el && el.offsetTop <= viewportCenter) {
          current = sector.id;
        }
      }
      setActiveSector(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentInfo = SECTORS.find((s) => s.id === activeSector) ?? SECTORS[0];

  return (
    <aside
      aria-label="Page section navigation"
      className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 2xl:flex"
    >
      <div className="pointer-events-auto rounded-lg border border-[var(--border-subtle)] bg-[#060A14]/85 px-3 py-2 text-right font-mono backdrop-blur-md">
        <div className="text-xs text-[var(--muted-strong)]">
          {currentInfo.code} · {currentInfo.spaceTag}
        </div>
        <div className="mt-0.5 text-xs font-semibold text-[var(--cyan-bright)]">
          {currentInfo.label}
        </div>
      </div>

      <nav className="pointer-events-auto relative flex flex-col items-end gap-3 py-1">
        <span
          aria-hidden="true"
          className="absolute right-[5px] top-1 bottom-1 w-px bg-white/10"
        />
        <span
          aria-hidden="true"
          className="absolute right-[5px] top-1 w-px bg-gradient-to-b from-[#38BDF8] via-[#7DD3FC] to-[#818CF8] transition-all duration-150"
          style={{ height: `${Math.max(8, scrollPct * 100)}%` }}
        />

        {SECTORS.map((sector) => {
          const isActive = sector.id === activeSector;
          return (
            <a
              key={sector.id}
              href={`#${sector.id}`}
              aria-current={isActive ? "location" : undefined}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`font-mono text-xs transition-all duration-200 ${
                  isActive
                    ? "translate-x-0 text-[var(--cyan-bright)] opacity-100"
                    : "translate-x-1 text-[var(--muted-strong)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                }`}
              >
                {sector.label}
              </span>
              <span
                className={`relative z-10 h-[11px] w-[11px] rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-110 border-[#7DD3FC] bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                    : "border-white/30 bg-[#04060C] group-hover:border-[#38BDF8]"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
