"use client";

import { useEffect, useState } from "react";

const SECTORS = [
  { id: "hero", code: "00", label: "LAUNCHPAD", altitude: "408 KM" },
  { id: "ecosystem", code: "01", label: "CONSTELLATION", altitude: "512 KM" },
  { id: "architecture", code: "02", label: "ARCHITECTURE", altitude: "640 KM" },
  { id: "manifesto", code: "03", label: "MANIFESTO", altitude: "780 KM" },
  { id: "roadmap", code: "04", label: "MISSION LOG", altitude: "920 KM" },
  { id: "community", code: "05", label: "DEEP ORBIT", altitude: "1,240 KM" },
];

/**
 * Aerospace HUD telemetry rail fixed to the right margin on xl+ screens.
 * Tracks scroll altitude and lets users jump smoothly between orbital sectors.
 */
export function OrbitalTelemetryRail() {
  const [activeSector, setActiveSector] = useState("hero");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollPct(pct);

      const viewportCenter = window.scrollY + window.innerHeight * 0.4;
      let current = "hero";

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
      aria-label="Orbital sector navigation"
      className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 2xl:flex"
    >
      {/* Live Altitude Readout */}
      <div className="pointer-events-auto rounded-lg border border-[var(--border-subtle)] bg-[#060A14]/80 px-2.5 py-2 text-right font-mono backdrop-blur-md">
        <div className="text-[0.58rem] uppercase tracking-[0.16em] text-[var(--muted)]">
          ORBIT // {currentInfo.code}
        </div>
        <div className="mt-0.5 text-[0.68rem] font-semibold text-[var(--cyan-bright)]">
          ALT {currentInfo.altitude}
        </div>
      </div>

      {/* Waypoints */}
      <nav className="pointer-events-auto relative flex flex-col items-end gap-2.5 py-1">
        {/* Progress rail track */}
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
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-all duration-200 ${
                  isActive
                    ? "translate-x-0 text-[var(--cyan-bright)] opacity-100"
                    : "translate-x-1 text-[var(--muted)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {sector.label}
              </span>
              <span
                className={`relative z-10 h-[11px] w-[11px] rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-110 border-[#7DD3FC] bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                    : "border-white/25 bg-[#04060C] group-hover:border-[#38BDF8]"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
