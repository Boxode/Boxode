"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { ProjectAura } from "@/data/ecosystem";
import { useQualityTier } from "@/providers/QualityTierProvider";
import { useInView } from "@/lib/use-in-view";
import { createStarfield } from "./create-starfield";
import { createPlanetRig } from "./create-planet";

const FALLBACK_STARS = [
  { top: "10%", left: "12%", size: 2 },
  { top: "18%", left: "28%", size: 1.5 },
  { top: "8%", left: "48%", size: 2 },
  { top: "15%", left: "72%", size: 2.5 },
  { top: "24%", left: "88%", size: 1.5 },
  { top: "36%", left: "8%", size: 1.5 },
  { top: "42%", left: "92%", size: 2 },
  { top: "55%", left: "16%", size: 2 },
  { top: "62%", left: "82%", size: 1.5 },
  { top: "28%", left: "62%", size: 1.5 },
];

/**
 * Native Three.js Hero Universe powered by THREE.Timer (zero deprecated THREE.Clock).
 * Adapts star count & DPR to QualityTier and pauses rendering when off-screen.
 */
export function OrbitalUniverseCanvas({ activeAura = "flare" }: { activeAura?: ProjectAura }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const pulseRef = useRef(0);
  const inViewRef = useRef(true);
  const planetApiRef = useRef<{ setAura: (a: ProjectAura) => void } | null>(null);

  const { config } = useQualityTier();
  const inView = useInView(containerRef, "150px");
  inViewRef.current = inView;

  useEffect(() => {
    planetApiRef.current?.setAura(activeAura);
    pulseRef.current = 1;
  }, [activeAura]);

  useEffect(() => {
    if (!config.enableWebGL) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, config.dpr[1]);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: config.starCount > 600,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(pixelRatio);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const starfield = createStarfield(config.starCount, pixelRatio);
    const planet = createPlanetRig(activeAura);
    planetApiRef.current = planet;
    scene.add(starfield.object, planet.object);

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      const headline = container.parentElement?.querySelector("h1");
      let anchorPx: number | undefined;
      if (headline) {
        const hr = headline.getBoundingClientRect();
        const cr = container.getBoundingClientRect();
        anchorPx = hr.top - cr.top + hr.height * 0.4;
      }
      planet.layout(camera.aspect, h, anchorPx);
      renderer.setSize(w, h, false);
    };
    resize();
    // Re-anchor once the headline entrance animation and web fonts have settled.
    const settleTimer = window.setTimeout(resize, 1300);
    document.fonts?.ready.then(resize);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const timer = new THREE.Timer();
    let frameId = 0;

    const renderFrame = (timestamp: number) => {
      frameId = window.requestAnimationFrame(renderFrame);
      if (!inViewRef.current || document.hidden) return;

      timer.update(timestamp);
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      pulseRef.current = Math.max(0, pulseRef.current - dt * 1.45);
      starfield.update(elapsed, dt, pointerRef.current, pulseRef.current);
      planet.update(elapsed, dt, pointerRef.current, pulseRef.current);
      renderer.render(scene, camera);
    };

    frameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.clearTimeout(settleTimer);
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      planetApiRef.current = null;
      starfield.dispose();
      planet.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.enableWebGL, config.starCount, config.dpr]);

  if (!config.enableWebGL) {
    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(90,29,12,0.5),transparent_72%)]"
      >
        {FALLBACK_STARS.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#efeae0]/70"
            style={{ top: s.top, left: s.left, width: `${s.size}px`, height: `${s.size}px` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
