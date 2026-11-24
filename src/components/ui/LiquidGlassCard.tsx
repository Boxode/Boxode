"use client";

import { useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useQualityTier } from "@/providers/QualityTierProvider";
import type { ProjectAura } from "@/data/ecosystem";

interface LiquidGlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  aura?: ProjectAura | "neutral";
  spotlight?: boolean;
  interactive?: boolean;
}

const AURA_BORDER: Record<ProjectAura | "neutral", string> = {
  neutral: "border-[var(--border-subtle)] hover:border-[var(--border-medium)]",
  cyan: "border-[rgba(56,189,248,0.22)] hover:border-[rgba(56,189,248,0.5)]",
  emerald: "border-[rgba(16,185,129,0.22)] hover:border-[rgba(16,185,129,0.5)]",
  violet: "border-[rgba(129,140,248,0.22)] hover:border-[rgba(129,140,248,0.5)]",
  amber: "border-[rgba(245,158,11,0.22)] hover:border-[rgba(245,158,11,0.5)]",
};

const AURA_TOP_RIM: Record<ProjectAura | "neutral", string> = {
  neutral: "from-transparent via-[rgba(237,241,247,0.25)] to-transparent",
  cyan: "from-transparent via-[#38BDF8]/80 to-transparent",
  emerald: "from-transparent via-[#10B981]/80 to-transparent",
  violet: "from-transparent via-[#818CF8]/80 to-transparent",
  amber: "from-transparent via-[#F59E0B]/80 to-transparent",
};

const AURA_SPOTLIGHT: Record<ProjectAura | "neutral", string> = {
  neutral: "rgba(237, 241, 247, 0.08)",
  cyan: "rgba(56, 189, 248, 0.16)",
  emerald: "rgba(16, 185, 129, 0.16)",
  violet: "rgba(129, 140, 248, 0.16)",
  amber: "rgba(245, 158, 11, 0.16)",
};

export function LiquidGlassCard({
  children,
  aura = "neutral",
  spotlight = true,
  interactive = true,
  className,
  ...props
}: LiquidGlassCardProps) {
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
    const rotY = enableTilt ? normX * 2.4 : 0;
    const rotX = enableTilt ? -normY * 2.4 : 0;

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
        interactive
          ? {
              transform: `perspective(1100px) rotateX(${state.rotX.toFixed(2)}deg) rotateY(${state.rotY.toFixed(2)}deg)`,
            }
          : undefined
      }
      className={cn(
        "liquid-glass group relative overflow-hidden rounded-[var(--radius-lg)] transition-[border-color,transform,box-shadow] duration-300 ease-[var(--ease-orbital)] will-change-transform",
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
