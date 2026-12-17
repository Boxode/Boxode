"use client";

import { useEffect, useRef, useState } from "react";
import { useQualityTier } from "@/providers/QualityTierProvider";
import { useInView } from "@/lib/use-in-view";
import { LAYER_THEME } from "./gyro-themes";

const CX = 160;
const CY = 160;
const RX = 134;
const RY = 58;
const INNER_RX = 112;
const INNER_RY = 46;

const BACK_ARC = `M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY}`;
const FRONT_ARC = `M ${CX + RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX - RX} ${CY}`;
const INNER_BACK_ARC = `M ${CX - INNER_RX} ${CY} A ${INNER_RX} ${INNER_RY} 0 0 1 ${CX + INNER_RX} ${CY}`;
const INNER_FRONT_ARC = `M ${CX + INNER_RX} ${CY} A ${INNER_RX} ${INNER_RY} 0 0 1 ${CX - INNER_RX} ${CY}`;

/**
 * Zero-rerender 3D-occluded Orbital Gyroscope Core:
 * Updates all orbital ring dashes, tilt, and satellite positions via direct SVG ref mutation.
 */
export function OrbitalGyroscopeCore({ activeLayer }: { activeLayer: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backTiltRef = useRef<SVGGElement>(null);
  const frontTiltRef = useRef<SVGGElement>(null);
  const backDashRef = useRef<SVGPathElement>(null);
  const frontDashRef = useRef<SVGPathElement>(null);
  const innerBackDashRef = useRef<SVGPathElement>(null);
  const innerFrontDashRef = useRef<SVGPathElement>(null);
  const backSatGroupRef = useRef<SVGGElement>(null);
  const frontSatGroupRef = useRef<SVGGElement>(null);
  const backTrailRef = useRef<SVGPathElement>(null);
  const frontTrailRef = useRef<SVGPathElement>(null);
  const backHaloRef = useRef<SVGCircleElement>(null);
  const backCoreRef = useRef<SVGCircleElement>(null);
  const frontHaloRef = useRef<SVGCircleElement>(null);
  const frontCoreRef = useRef<SVGCircleElement>(null);
  const angleRef = useRef(0.45);

  const { config } = useQualityTier();
  const inView = useInView(rootRef, "120px");
  const [igniteKey, setIgniteKey] = useState(0);
  const theme = LAYER_THEME[activeLayer] ?? LAYER_THEME[0];

  useEffect(() => {
    setIgniteKey((k) => k + 1);
  }, [activeLayer]);

  const applyAngleToDom = (theta: number) => {
    const mx = (CX + RX * Math.cos(theta)).toFixed(1);
    const my = (CY + RY * Math.sin(theta)).toFixed(1);
    const isFront = Math.sin(theta) >= 0;

    const trailStart = theta - 0.78;
    const tx1 = (CX + RX * Math.cos(trailStart)).toFixed(1);
    const ty1 = (CY + RY * Math.sin(trailStart)).toFixed(1);
    const trailD = `M ${tx1} ${ty1} A ${RX} ${RY} 0 0 1 ${mx} ${my}`;

    const dashOffset = (-theta * 46).toFixed(1);
    const innerDashOffset = (theta * 32).toFixed(1);
    const tiltAttr = `rotate(${(-16 + Math.sin(theta * 0.5) * 3).toFixed(2)} ${CX} ${CY})`;

    backTiltRef.current?.setAttribute("transform", tiltAttr);
    frontTiltRef.current?.setAttribute("transform", tiltAttr);
    backDashRef.current?.setAttribute("stroke-dashoffset", dashOffset);
    frontDashRef.current?.setAttribute("stroke-dashoffset", dashOffset);
    innerBackDashRef.current?.setAttribute("stroke-dashoffset", innerDashOffset);
    innerFrontDashRef.current?.setAttribute("stroke-dashoffset", innerDashOffset);

    if (backSatGroupRef.current) backSatGroupRef.current.style.opacity = isFront ? "0" : "1";
    if (frontSatGroupRef.current) frontSatGroupRef.current.style.opacity = isFront ? "1" : "0";

    backTrailRef.current?.setAttribute("d", trailD);
    frontTrailRef.current?.setAttribute("d", trailD);
    [backHaloRef.current, backCoreRef.current, frontHaloRef.current, frontCoreRef.current].forEach(
      (el) => {
        el?.setAttribute("cx", mx);
        el?.setAttribute("cy", my);
      }
    );
  };

  useEffect(() => {
    applyAngleToDom(angleRef.current);
  }, []);

  useEffect(() => {
    if (!inView || config.targetFps === 0) return;

    let frame = 0;
    let lastTick = performance.now();
    let lastRender = lastTick;
    const minFrameMs = 1000 / config.targetFps;

    const tick = (now: number) => {
      frame = window.requestAnimationFrame(tick);
      if (document.hidden || now - lastRender < minFrameMs) return;

      const dt = Math.min(0.06, (now - lastTick) / 1000);
      lastTick = now;
      lastRender = now;
      angleRef.current += dt * 1.05;
      applyAngleToDom(angleRef.current);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, config.targetFps]);

  const backFilter = config.enableSvgGlowFilter ? "url(#coreRingGlowBack)" : undefined;
  const frontFilter = config.enableSvgGlowFilter ? "url(#coreRingGlowFront)" : undefined;

  return (
    <div
      ref={rootRef}
      className="relative mx-auto my-4 flex aspect-square w-full max-w-[260px] items-center justify-center sm:max-w-[315px]"
    >
      <svg viewBox="0 0 320 320" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx={CX} cy={CY} r="148" fill="none" stroke={theme.hex} strokeOpacity="0.14" strokeWidth="1" strokeDasharray="2 7" />
        <circle cx={CX} cy={CY} r="108" fill="none" stroke="rgba(239,234,224,0.06)" strokeWidth="1" />
        <line x1={CX} y1="6" x2={CX} y2="16" stroke={theme.hex} strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1={CX} y1="304" x2={CX} y2="314" stroke={theme.hex} strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="6" y1={CY} x2="16" y2={CY} stroke={theme.hex} strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="304" y1={CY} x2="314" y2={CY} stroke={theme.hex} strokeOpacity="0.45" strokeWidth="1.2" />
      </svg>

      {config.targetFps > 0 && (
        <span
          key={igniteKey}
          aria-hidden="true"
          className="animate-plasma-ignite pointer-events-none absolute h-28 w-28 rounded-full border-2"
          style={{ borderColor: theme.hex, boxShadow: `0 0 38px ${theme.glow}` }}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full blur-2xl transition-colors duration-700"
        style={{ backgroundColor: theme.glow, opacity: 0.26 }}
      />

      {/* Rear Half of Orbital Ring */}
      <svg viewBox="0 0 320 320" className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible" aria-hidden="true">
        {config.enableSvgGlowFilter && (
          <defs>
            <filter id="coreRingGlowBack" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        )}
        <g ref={backTiltRef}>
          <path d={BACK_ARC} fill="none" stroke={theme.hex} strokeOpacity="0.72" strokeWidth="2" filter={backFilter} />
          <path ref={backDashRef} d={BACK_ARC} fill="none" stroke={theme.highlight} strokeOpacity="0.95" strokeWidth="1.4" strokeDasharray="24 18" />
          <path ref={innerBackDashRef} d={INNER_BACK_ARC} fill="none" stroke={theme.hex} strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="6 8" />
          <g ref={backSatGroupRef} filter={backFilter}>
            <path ref={backTrailRef} fill="none" stroke={theme.highlight} strokeWidth="3" strokeLinecap="round" />
            <circle ref={backHaloRef} r="10" fill={theme.hex} opacity="0.45" />
            <circle ref={backCoreRef} r="4.5" fill="#FFFFFF" />
          </g>
        </g>
      </svg>

      {/* Central Planetary Core */}
      <div
        className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/25 transition-all duration-700"
        style={{
          background: theme.gradient,
          boxShadow: `0 0 60px -6px ${theme.glow}, inset -12px -14px 26px rgba(6,6,8,0.85)`,
        }}
      >
        <svg viewBox="0 0 40 40" className="h-9 w-9 drop-shadow-[0_0_12px_rgba(255,255,255,0.7)]">
          <polygon points="20,4 35,12 20,20 5,12" fill="rgba(255,255,255,0.92)" />
          <polygon points="5,12 20,20 20,36 5,28" fill="rgba(255,255,255,0.48)" />
          <polygon points="35,12 20,20 20,36 35,28" fill="rgba(13,11,12,0.65)" />
        </svg>
      </div>

      {/* Front Half of Orbital Ring */}
      <svg viewBox="0 0 320 320" className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible" aria-hidden="true">
        {config.enableSvgGlowFilter && (
          <defs>
            <filter id="coreRingGlowFront" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        )}
        <g ref={frontTiltRef}>
          <path d={FRONT_ARC} fill="none" stroke={theme.hex} strokeOpacity="0.82" strokeWidth="2.1" filter={frontFilter} />
          <path ref={frontDashRef} d={FRONT_ARC} fill="none" stroke={theme.highlight} strokeOpacity="0.98" strokeWidth="1.5" strokeDasharray="24 18" />
          <path ref={innerFrontDashRef} d={INNER_FRONT_ARC} fill="none" stroke={theme.hex} strokeOpacity="0.52" strokeWidth="1.1" strokeDasharray="6 8" />
          <g ref={frontSatGroupRef} filter={frontFilter}>
            <path ref={frontTrailRef} fill="none" stroke={theme.highlight} strokeWidth="3.2" strokeLinecap="round" />
            <circle ref={frontHaloRef} r="12" fill={theme.hex} opacity="0.48" />
            <circle ref={frontCoreRef} r="5.2" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
}
