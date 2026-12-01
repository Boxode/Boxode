import { HeroSection } from "@/features/hero/HeroSection";
import { LiveTelemetrySection } from "@/features/telemetry/LiveTelemetrySection";
import { EcosystemSection } from "@/features/ecosystem/EcosystemSection";
import { ArchitectureSection } from "@/features/architecture/ArchitectureSection";
import { RoadmapSection } from "@/features/roadmap/RoadmapSection";
import { CommunitySection } from "@/features/community/CommunitySection";
import { OrbitalTelemetryRail } from "@/components/ui/OrbitalTelemetryRail";

export default function HomePage() {
  return (
    <>
      <OrbitalTelemetryRail />
      <HeroSection />
      <LiveTelemetrySection />
      <EcosystemSection />
      <ArchitectureSection />
      <RoadmapSection />
      <CommunitySection />
    </>
  );
}
