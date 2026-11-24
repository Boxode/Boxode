"use client";

import { useEffect, useRef } from "react";
import { useQualityTier } from "@/providers/QualityTierProvider";

/**
 * Smooth deep-space ambient cursor aura for high-tier fine-pointer devices.
 * Automatically disabled on low/medium PCs, touch screens, and reduced motion.
 */
export function CosmicCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const { config } = useQualityTier();

  useEffect(() => {
    if (!config.enableCursorGlow) return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = glowRef.current;

    if (!isFine || isReduced || !el) return;

    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;
    let frameId = 0;
    let visible = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frameId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX - 210;
      targetY = e.clientY - 210;
      if (!visible) {
        visible = true;
        el.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [config.enableCursorGlow]);

  if (!config.enableCursorGlow) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[420px] w-[420px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      style={{
        background:
          "radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, rgba(129, 140, 248, 0.045) 36%, transparent 70%)",
      }}
    />
  );
}
