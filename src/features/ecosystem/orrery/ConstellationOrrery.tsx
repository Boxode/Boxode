"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Compass, Pause, Play } from "lucide-react";
import { BOXODE_PROJECTS } from "@/data/ecosystem";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useQualityTier } from "@/providers/QualityTierProvider";
import { useInView } from "@/lib/use-in-view";
import { AURA_COLORS, ORBIT_CONFIG, ORRERY_CX, ORRERY_CY } from "./orrery-config";
import { OrreryBackdrop } from "./OrreryBackdrop";
import { OrrerySvgStage, type PlanetPosition } from "./OrrerySvgStage";

/**
 * Interactive Planetary Constellation Orrery:
 * Automatically pauses rAF when off-screen or on low-tier PCs, and throttles
 * frame cadence to 30fps on medium-tier PCs to keep CPU/GPU usage minimal.
 */
export function ConstellationOrrery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { config } = useQualityTier();
  const inView = useInView(containerRef, "120px");

  const [lockedId, setLockedId] = useState(BOXODE_PROJECTS[0].id);
  const [paused, setPaused] = useState(false);
  const [positions, setPositions] = useState<PlanetPosition[]>(() =>
    ORBIT_CONFIG.map((cfg) => ({
      x: ORRERY_CX + cfg.rx * Math.cos(cfg.startAngle),
      y: ORRERY_CY + cfg.ry * Math.sin(cfg.startAngle),
      sin: Math.sin(cfg.startAngle),
    }))
  );

  const anglesRef = useRef(ORBIT_CONFIG.map((c) => c.startAngle));

  useEffect(() => {
    if (paused || !inView || config.targetFps === 0) return;

    let frameId = 0;
    let lastTick = performance.now();
    let lastRender = lastTick;
    const minFrameMs = 1000 / config.targetFps;

    const tick = (now: number) => {
      frameId = window.requestAnimationFrame(tick);
      if (document.hidden || now - lastRender < minFrameMs) return;

      const dt = Math.min(0.06, (now - lastTick) / 1000);
      lastTick = now;
      lastRender = now;

      setPositions(
        ORBIT_CONFIG.map((cfg, i) => {
          anglesRef.current[i] += cfg.speed * dt;
          const a = anglesRef.current[i];
          return {
            x: ORRERY_CX + cfg.rx * Math.cos(a),
            y: ORRERY_CY + cfg.ry * Math.sin(a),
            sin: Math.sin(a),
          };
        })
      );
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [paused, inView, config.targetFps]);

  const lockedProject =
    BOXODE_PROJECTS.find((p) => p.id === lockedId) ?? BOXODE_PROJECTS[0];
  const lockedColors = AURA_COLORS[lockedProject.aura];

  return (
    <div
      ref={containerRef}
      className="liquid-glass relative overflow-hidden rounded-[var(--radius-lg)] border-[var(--border-medium)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#050914]/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--cyan-bright)]">
          <Compass size={13} />
          <span>LIVE CONSTELLATION ORRERY // CLICK ANY ORBITAL NODE</span>
        </div>

        {config.targetFps > 0 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-[var(--muted-strong)] transition-colors hover:border-[var(--border-cyan)] hover:text-[var(--text)]"
          >
            {paused ? <Play size={10} /> : <Pause size={10} />}
            <span>{paused ? "Resume Orbit" : "Freeze Orbit"}</span>
          </button>
        )}
      </div>

      <div className="relative h-[340px] w-full overflow-hidden bg-[radial-gradient(ellipse_78%_72%_at_50%_50%,rgba(16,46,78,0.44)_0%,rgba(9,20,42,0.72)_48%,#03060e_88%)] sm:h-[380px]">
        <OrreryBackdrop enableMeteors={config.enableMeteors} />
        <OrrerySvgStage
          positions={positions}
          lockedColor={lockedColors.primary}
          enableGlowFilter={config.enableSvgGlowFilter}
          onSelectProject={setLockedId}
        />
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] bg-[#050914]/95 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: lockedColors.primary,
              boxShadow: `0 0 12px ${lockedColors.glow}`,
            }}
          />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text)]">
            LOCKED: {lockedProject.name}
          </span>
          <span className="hidden h-3.5 w-px bg-[var(--border-medium)] sm:inline-block" />
          <span className="text-xs text-[var(--muted-strong)]">{lockedProject.tagline}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={lockedProject.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[0.7rem] text-[var(--text)] transition-colors hover:border-[var(--border-cyan)]"
          >
            <GitHubIcon size={12} />
            <span>GitHub</span>
          </a>
          {lockedProject.websiteUrl && (
            <a
              href={lockedProject.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[var(--text)] px-3 py-1.5 font-mono text-[0.7rem] font-medium text-[#04060C] transition-colors hover:bg-white"
            >
              <span>Launch</span>
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
