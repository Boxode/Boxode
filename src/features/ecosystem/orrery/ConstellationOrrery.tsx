"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Compass, Pause, Play } from "lucide-react";
import { BOXODE_PROJECTS } from "@/data/ecosystem";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useQualityTier } from "@/providers/QualityTierProvider";
import { useInView } from "@/lib/use-in-view";
import { AURA_COLORS, ORBIT_CONFIG, ORRERY_CX, ORRERY_CY } from "./orrery-config";
import { OrreryBackdrop } from "./OrreryBackdrop";

interface ConstellationOrreryProps {
  selectedId: string;
  onSelectProject: (id: string) => void;
}

/**
 * Interactive Planetary Constellation Orrery:
 * - Zero React re-renders per frame: mutates SVG node transforms & signal lines via refs.
 * - Full keyboard navigation (Tab + Enter/Space) on every orbiting planet.
 * - Automatically pauses rAF when scrolled off-screen or on low-tier PCs.
 */
export function ConstellationOrrery({
  selectedId,
  onSelectProject,
}: ConstellationOrreryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rearGroupRefs = useRef<(SVGGElement | null)[]>([]);
  const frontGroupRefs = useRef<(SVGGElement | null)[]>([]);
  const carrierLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const pulseLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const anglesRef = useRef(ORBIT_CONFIG.map((c) => c.startAngle));

  const { config } = useQualityTier();
  const inView = useInView(containerRef, "120px");
  const [paused, setPaused] = useState(false);

  // Sync SVG DOM attributes directly without triggering React re-renders
  const applyAnglesToDom = () => {
    ORBIT_CONFIG.forEach((cfg, i) => {
      const a = anglesRef.current[i];
      const x = (ORRERY_CX + cfg.rx * Math.cos(a)).toFixed(2);
      const y = (ORRERY_CY + cfg.ry * Math.sin(a)).toFixed(2);
      const isFront = Math.sin(a) >= 0;

      const rearEl = rearGroupRefs.current[i];
      const frontEl = frontGroupRefs.current[i];
      const carrierEl = carrierLineRefs.current[i];
      const pulseEl = pulseLineRefs.current[i];

      if (rearEl) {
        rearEl.setAttribute("transform", `translate(${x} ${y})`);
        rearEl.style.opacity = isFront ? "0" : "1";
        rearEl.style.pointerEvents = isFront ? "none" : "auto";
      }
      if (frontEl) {
        frontEl.setAttribute("transform", `translate(${x} ${y})`);
        frontEl.style.opacity = isFront ? "1" : "0";
        frontEl.style.pointerEvents = isFront ? "auto" : "none";
      }
      if (carrierEl) {
        carrierEl.setAttribute("x2", x);
        carrierEl.setAttribute("y2", y);
      }
      if (pulseEl) {
        pulseEl.setAttribute("x2", x);
        pulseEl.setAttribute("y2", y);
      }
    });
  };

  useEffect(() => {
    applyAnglesToDom();
  }, []);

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

      for (let i = 0; i < ORBIT_CONFIG.length; i++) {
        anglesRef.current[i] += ORBIT_CONFIG[i].speed * dt;
      }
      applyAnglesToDom();
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [paused, inView, config.targetFps]);

  const lockedProject =
    BOXODE_PROJECTS.find((p) => p.id === selectedId) ?? BOXODE_PROJECTS[0];
  const lockedColors = AURA_COLORS[lockedProject.aura];
  const glowFilter = config.enableSvgGlowFilter ? "url(#orbitalGlow)" : undefined;

  function handleNodeKeyDown(e: KeyboardEvent<SVGGElement>, id: string) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectProject(id);
    }
  }

  return (
    <div
      ref={containerRef}
      className="liquid-glass relative overflow-hidden rounded-[var(--radius-lg)] border-[var(--border-medium)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#050914]/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--cyan-bright)]">
          <Compass size={13} />
          <span>Constellation Orrery · Select any node</span>
        </div>

        {config.targetFps > 0 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--muted-strong)] transition-colors hover:border-[var(--border-cyan)] hover:text-[var(--text)]"
          >
            {paused ? <Play size={11} /> : <Pause size={11} />}
            <span>{paused ? "Resume Orbit" : "Freeze Orbit"}</span>
          </button>
        )}
      </div>

      <div className="relative h-[340px] w-full overflow-hidden bg-[radial-gradient(ellipse_78%_72%_at_50%_50%,rgba(16,46,78,0.44)_0%,rgba(9,20,42,0.72)_48%,#03060e_88%)] sm:h-[380px]">
        <OrreryBackdrop enableMeteors={config.enableMeteors} />

        <svg
          viewBox="0 0 800 370"
          className="relative z-10 h-full w-full select-none"
          role="img"
          aria-label="Interactive Boxode open-source constellation orrery"
        >
          <defs>
            <radialGradient id="boxodeCoreSphere" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="32%" stopColor="#38BDF8" />
              <stop offset="72%" stopColor="#1C4D70" />
              <stop offset="100%" stopColor="#040814" />
            </radialGradient>
            {config.enableSvgGlowFilter && (
              <filter id="orbitalGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            )}
          </defs>

          {/* Ultra-translucent continuous orbital tracks */}
          {ORBIT_CONFIG.map((cfg, idx) => {
            const proj = BOXODE_PROJECTS[idx];
            const c = AURA_COLORS[proj.aura];
            return (
              <g key={proj.id}>
                <ellipse
                  cx={ORRERY_CX}
                  cy={ORRERY_CY}
                  rx={cfg.rx}
                  ry={cfg.ry}
                  fill="none"
                  stroke={c.primary}
                  strokeWidth="0.75"
                  opacity="0.045"
                />
                <ellipse
                  cx={ORRERY_CX}
                  cy={ORRERY_CY}
                  rx={cfg.rx}
                  ry={cfg.ry}
                  fill="none"
                  stroke="rgba(203, 213, 225, 0.065)"
                  strokeWidth="0.7"
                />
              </g>
            );
          })}

          {/* Multi-channel energy signals from Boxode Core to all 4 planets */}
          {BOXODE_PROJECTS.map((proj, idx) => {
            const c = AURA_COLORS[proj.aura];
            const cfg = ORBIT_CONFIG[idx];
            const x = ORRERY_CX + cfg.rx * Math.cos(cfg.startAngle);
            const y = ORRERY_CY + cfg.ry * Math.sin(cfg.startAngle);
            return (
              <g key={`signal-${proj.id}`}>
                <line
                  ref={(el) => {
                    carrierLineRefs.current[idx] = el;
                  }}
                  x1={ORRERY_CX}
                  y1={ORRERY_CY}
                  x2={x}
                  y2={y}
                  stroke={c.primary}
                  strokeWidth="0.85"
                  strokeOpacity="0.24"
                />
                <line
                  ref={(el) => {
                    pulseLineRefs.current[idx] = el;
                  }}
                  x1={ORRERY_CX}
                  y1={ORRERY_CY}
                  x2={x}
                  y2={y}
                  stroke={c.primary}
                  strokeWidth="1.65"
                  strokeOpacity="0.88"
                  className="animate-thread-flow"
                  style={{ animationDelay: `${idx * -0.72}s` }}
                  filter={glowFilter}
                />
              </g>
            );
          })}

          {/* Rear-Arc Planets (behind Core) */}
          {BOXODE_PROJECTS.map((proj, idx) => {
            const c = AURA_COLORS[proj.aura].primary;
            return (
              <g
                key={`rear-${proj.id}`}
                ref={(el) => {
                  rearGroupRefs.current[idx] = el;
                }}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${proj.name}`}
                onClick={() => onSelectProject(proj.id)}
                onKeyDown={(e) => handleNodeKeyDown(e, proj.id)}
                className="cursor-pointer outline-none"
              >
                <circle r="15" fill="none" stroke={c} strokeWidth="1" strokeDasharray="3 3" opacity="0.82" />
                <circle r="12" fill={c} opacity="0.3" />
                <circle r="7.5" fill={c} filter={glowFilter} />
                <circle cx="-1.5" cy="-1.5" r="2" fill="#FFFFFF" opacity="0.92" />
                <text
                  y="-20"
                  textAnchor="middle"
                  fill="#EDF1F7"
                  fontSize="12"
                  fontWeight="500"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {proj.name}
                </text>
              </g>
            );
          })}

          {/* Central Boxode Core */}
          <g>
            <circle cx={ORRERY_CX} cy={ORRERY_CY} r="52" fill={lockedColors.primary} opacity="0.12" />
            <circle
              cx={ORRERY_CX}
              cy={ORRERY_CY}
              r="34"
              fill="url(#boxodeCoreSphere)"
              stroke="#7DD3FC"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              filter={glowFilter}
            />
            <g transform={`translate(${ORRERY_CX - 12}, ${ORRERY_CY - 13})`}>
              <polygon points="12,1 23,7 12,13 1,7" fill="rgba(255,255,255,0.9)" />
              <polygon points="1,7 12,13 12,25 1,19" fill="rgba(186,230,253,0.55)" />
              <polygon points="23,7 12,13 12,25 23,19" fill="rgba(14,42,71,0.75)" />
            </g>
          </g>

          {/* Front-Arc Planets (in front of Core) */}
          {BOXODE_PROJECTS.map((proj, idx) => {
            const c = AURA_COLORS[proj.aura].primary;
            return (
              <g
                key={`front-${proj.id}`}
                ref={(el) => {
                  frontGroupRefs.current[idx] = el;
                }}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${proj.name}`}
                onClick={() => onSelectProject(proj.id)}
                onKeyDown={(e) => handleNodeKeyDown(e, proj.id)}
                className="cursor-pointer outline-none"
              >
                <circle r="15" fill="none" stroke={c} strokeWidth="1" strokeDasharray="3 3" opacity="0.82" />
                <circle r="12" fill={c} opacity="0.3" />
                <circle r="7.5" fill={c} filter={glowFilter} />
                <circle cx="-1.5" cy="-1.5" r="2" fill="#FFFFFF" opacity="0.92" />
                <text
                  y="26"
                  textAnchor="middle"
                  fill="#EDF1F7"
                  fontSize="12"
                  fontWeight="500"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {proj.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Selected Project Readout */}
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
            Selected: {lockedProject.name}
          </span>
          <span className="hidden h-3.5 w-px bg-[var(--border-medium)] sm:inline-block" />
          <span className="text-xs text-[var(--muted-strong)]">{lockedProject.tagline}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <a
            href={`#project-${lockedProject.id}`}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--muted-strong)] transition-colors hover:border-[var(--border-cyan)] hover:text-[var(--text)]"
          >
            <span>View Demo</span>
          </a>
          <a
            href={lockedProject.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--border-cyan)]"
          >
            <GitHubIcon size={12} />
            <span>GitHub</span>
          </a>
          {lockedProject.websiteUrl && (
            <a
              href={lockedProject.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[var(--text)] px-3 py-1.5 font-mono text-xs font-medium text-[#04060C] transition-colors hover:bg-white"
            >
              <span>Try Live</span>
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
