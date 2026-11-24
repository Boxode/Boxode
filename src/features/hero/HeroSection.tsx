"use client";

import { useState } from "react";
import { BOXODE_PROJECTS } from "@/data/ecosystem";
import { CosmicMeteors } from "@/components/ui/CosmicMeteors";
import { OrbitalUniverseCanvas } from "./three/OrbitalUniverseCanvas";
import { HeroTelemetryRail } from "./HeroTelemetryRail";
import { HeroHeadline } from "./HeroHeadline";
import { HeroMissionConsole } from "./HeroMissionConsole";
import { HeroPlanetaryHorizon } from "./HeroPlanetaryHorizon";

export function HeroSection() {
  const [selectedId, setSelectedId] = useState(BOXODE_PROJECTS[0].id);
  const activeProject =
    BOXODE_PROJECTS.find((p) => p.id === selectedId) ?? BOXODE_PROJECTS[0];

  return (
    <section
      id="hero"
      className="relative overflow-clip bg-[linear-gradient(180deg,#03050a_0%,#050b18_42%,#0b1e36_78%,#13395d_100%)] pt-28 pb-36 sm:pt-32 sm:pb-44 lg:pt-36 lg:pb-52"
    >
      <OrbitalUniverseCanvas activeAura={activeProject.aura} />
      <CosmicMeteors />

      <div
        aria-hidden="true"
        className="orbital-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_30%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(28,77,112,0.08)_46%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-20 mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <HeroTelemetryRail />
        <HeroHeadline />
        <HeroMissionConsole
          activeProject={activeProject}
          onSelectProject={setSelectedId}
        />
      </div>

      <HeroPlanetaryHorizon />
    </section>
  );
}
