import { HeroSection } from "@/features/hero/HeroSection";
import { EcosystemSection } from "@/features/ecosystem/EcosystemSection";
import { ArchitectureSection } from "@/features/architecture/ArchitectureSection";
import { ManifestoSection } from "@/features/manifesto/ManifestoSection";
import { RoadmapSection } from "@/features/roadmap/RoadmapSection";
import { CommunitySection } from "@/features/community/CommunitySection";
import { OrbitalTelemetryRail } from "@/components/ui/OrbitalTelemetryRail";

export default function HomePage() {
  return (
    <>
      <OrbitalTelemetryRail />
      <HeroSection />
      <EcosystemSection />
      <ArchitectureSection />
      <ManifestoSection />
      <RoadmapSection />
      <CommunitySection />
    </>
  );
}
