"use client";

import { useState } from "react";
import { BOXODE_PROJECTS } from "@/data/ecosystem";
import { CosmicMeteors } from "@/components/ui/CosmicMeteors";
import { OrbitalUniverseCanvas } from "./three/OrbitalUniverseCanvas";
import { HeroTelemetryRail } from "./HeroTelemetryRail";
import { HeroHeadline } from "./HeroHeadline";
import { HeroQuickLaunch } from "./HeroQuickLaunch";
import { HeroPlanetaryHorizon } from "./HeroPlanetaryHorizon";

export function HeroSection() {
  const [selectedId, setSelectedId] = useState(BOXODE_PROJECTS[0].id);
  const activeProject =
    BOXODE_PROJECTS.find((p) => p.id === selectedId) ?? BOXODE_PROJECTS[0];

  return (
    <section
      id="overview"
      className="relative flex min-h-[100svh] flex-col overflow-clip bg-[var(--bg)] pt-[calc(var(--nav-height)+28px)] pb-0"
    >
      <div aria-hidden="true" className="nebula-mesh pointer-events-none absolute inset-0" />
      <OrbitalUniverseCanvas activeAura={activeProject.aura} />
      <CosmicMeteors />

      <div
        aria-hidden="true"
        className="orbital-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,#000_10%,transparent_100%)]"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-[var(--container-max)] flex-1 flex-col justify-between gap-12 px-4 pt-6 pb-10 sm:px-6 lg:pt-10">
        <div className="flex flex-col gap-10">
          <HeroTelemetryRail />
          <HeroHeadline />
        </div>
        <HeroQuickLaunch activeId={activeProject.id} onHighlight={setSelectedId} />
      </div>

      <HeroPlanetaryHorizon />
    </section>
  );
}
