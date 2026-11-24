"use client";

import type { CSSProperties } from "react";
import { useQualityTier } from "@/providers/QualityTierProvider";

const METEORS = [
  { top: "9%", left: "78%", duration: "8.5s", delay: "0.8s", width: 135 },
  { top: "18%", left: "92%", duration: "11.2s", delay: "3.4s", width: 170 },
  { top: "6%", left: "54%", duration: "13.6s", delay: "6.2s", width: 110 },
  { top: "26%", left: "86%", duration: "9.8s", delay: "8.9s", width: 150 },
  { top: "14%", left: "34%", duration: "14.4s", delay: "4.6s", width: 105 },
];

/**
 * Lightweight CSS-driven shooting stars. Automatically disabled on low-tier PCs.
 */
export function CosmicMeteors() {
  const { config } = useQualityTier();
  if (!config.enableMeteors) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {METEORS.map((m, i) => (
        <span
          key={i}
          className="animate-cosmic-meteor absolute h-px opacity-0 will-change-transform"
          style={
            {
              top: m.top,
              left: m.left,
              width: `${m.width}px`,
              background:
                "linear-gradient(90deg, rgba(186,230,253,0.95) 0%, rgba(56,189,248,0.55) 28%, transparent 100%)",
              boxShadow: "0 0 10px rgba(56,189,248,0.65)",
              "--meteor-duration": m.duration,
              "--meteor-delay": m.delay,
            } as CSSProperties
          }
        >
          <span className="absolute -top-[1.5px] left-0 h-1 w-1 rounded-full bg-white shadow-[0_0_8px_2px_rgba(125,211,252,0.95)]" />
        </span>
      ))}
    </div>
  );
}
