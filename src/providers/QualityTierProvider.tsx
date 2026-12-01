"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import {
  detectQualityTier,
  TIER_CONFIG,
  type QualityTier,
} from "@/lib/quality-tier";

interface QualityContextValue {
  tier: QualityTier;
  config: (typeof TIER_CONFIG)[QualityTier];
}

const QualityTierContext = createContext<QualityContextValue>({
  tier: "medium",
  config: TIER_CONFIG.medium,
});

/**
 * Provides adaptive hardware quality tier across the entire app.
 * Also applies `data-quality="low|medium|high"` to `<html>` so CSS blurs and
 * animations scale down gracefully on low-resource PCs.
 */
export function QualityTierProvider({ children }: { children: ReactNode }) {
  const [tier, setTier] = useState<QualityTier>("medium");

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    detectQualityTier().then((detected) => {
      if (cancelled) return;
      setTier(detected);
      document.documentElement.dataset.quality = detected;

      // Live FPS watchdog: if a "high" or "medium" PC drops below 24fps during
      // the first 1.5s of interaction, automatically step down one tier.
      if (detected === "low") return;

      let frames = 0;
      const start = performance.now();
      const sample = (now: number) => {
        frames += 1;
        const elapsed = now - start;
        if (elapsed < 1500) {
          rafId = window.requestAnimationFrame(sample);
          return;
        }
        const fps = (frames * 1000) / elapsed;
        if (!cancelled && fps < 24) {
          const downgraded: QualityTier = detected === "high" ? "medium" : "low";
          setTier(downgraded);
          document.documentElement.dataset.quality = downgraded;
        }
      };
      rafId = window.requestAnimationFrame(sample);
    });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const value = useMemo(
    () => ({ tier, config: TIER_CONFIG[tier] }),
    [tier]
  );

  return (
    <MotionConfig reducedMotion="user">
      <QualityTierContext.Provider value={value}>
        {children}
      </QualityTierContext.Provider>
    </MotionConfig>
  );
}

export function useQualityTier() {
  return useContext(QualityTierContext);
}
