"use client";

import { useRef, useState, type CSSProperties, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useQualityTier } from "@/providers/QualityTierProvider";
import type { ProjectAura } from "@/data/ecosystem";

interface InstrumentPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  aura?: ProjectAura | "neutral";
  spotlight?: boolean;
  interactive?: boolean;
}

const AURA_BORDER: Record<ProjectAura | "neutral", string> = {
  neutral: "border-[var(--border-subtle)] hover:border-[var(--border-bright)]",
  flare: "border-[rgba(255,90,31,0.24)] hover:border-[rgba(255,90,31,0.6)]",
  ion: "border-[rgba(184,242,59,0.22)] hover:border-[rgba(184,242,59,0.55)]",
  nebula: "border-[rgba(200,107,255,0.24)] hover:border-[rgba(200,107,255,0.6)]",
  solar: "border-[rgba(255,201,60,0.24)] hover:border-[rgba(255,201,60,0.6)]",
};

const AURA_TICK: Record<ProjectAura | "neutral", string> = {
  neutral: "rgba(239,234,224,0.5)",
  flare: "#ff5a1f",
  ion: "#b8f23b",
  nebula: "#c86bff",
  solar: "#ffc93c",
};

const AURA_TOP_RIM: Record<ProjectAura | "neutral", string> = {
  neutral: "from-transparent via-[rgba(239,234,224,0.25)] to-transparent",
  flare: "from-transparent via-[#ff5a1f]/80 to-transparent",
  ion: "from-transparent via-[#b8f23b]/80 to-transparent",
  nebula: "from-transparent via-[#c86bff]/80 to-transparent",
  solar: "from-transparent via-[#ffc93c]/80 to-transparent",
};

const AURA_SPOTLIGHT: Record<ProjectAura | "neutral", string> = {
  neutral: "rgba(239,234,224,0.08)",
  flare: "rgba(255,90,31,0.16)",
  ion: "rgba(184,242,59,0.16)",
  nebula: "rgba(200,107,255,0.16)",
  solar: "rgba(255,201,60,0.16)",
};

export function InstrumentPanel({
  children,
  aura = "neutral",
  spotlight = true,
  interactive = true,
  className,
  ...props
}: InstrumentPanelProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { config, tier } = useQualityTier();
  const [state, setState] = useState({ x: 0, y: 0, opacity: 0, rotX: 0, rotY: 0 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!cardRef.current || tier === "low") return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const enableTilt = interactive && config.enableCardTilt;
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;
    const rotY = enableTilt ? normX * 1.6 : 0;
    const rotX = enableTilt ? -normY * 1.6 : 0;

    setState({ x, y, opacity: spotlight ? 1 : 0, rotX, rotY });
  }

  function handleMouseLeave() {
    setState((prev) => ({ ...prev, opacity: 0, rotX: 0, rotY: 0 }));
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        {
          "--panel-tick": AURA_TICK[aura],
          ...(interactive
            ? {
                transform: `perspective(1100px) rotateX(${state.rotX.toFixed(2)}deg) rotateY(${state.rotY.toFixed(2)}deg)`,
              }
            : null),
        } as CSSProperties
      }
      className={cn(
        "panel group relative overflow-hidden rounded-[var(--radius-md)] transition-[border-color,transform,box-shadow] duration-300 ease-[var(--ease-orbital)] will-change-transform",
        AURA_BORDER[aura],
        interactive && "hover:shadow-[0_28px_80px_-28px_rgba(0,0,0,0.95)]",
        className
      )}
      {...props}
    >
      {/* Top specular hairline */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100",
          AURA_TOP_RIM[aura]
        )}
      />

      {/* Pointer-following subtle volumetric spotlight */}
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: state.opacity,
            background: `radial-gradient(460px circle at ${state.x}px ${state.y}px, ${AURA_SPOTLIGHT[aura]}, transparent 64%)`,
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
