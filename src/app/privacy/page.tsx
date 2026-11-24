import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { LegalLedger } from "@/components/ui/LegalLedger";
import { PRIVACY_HIGHLIGHTS, PRIVACY_SECTIONS } from "@/data/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Boxode's local-first, zero-telemetry privacy policy and data processing matrix for boxode.org and our open-source software.",
};

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="LEGAL // PRIVACY POLICY"
      title="Privacy"
      titleAccent="by architecture."
      description="We build local-first software because privacy should be an architectural guarantee—not an afterthought buried in opaque legal fine print."
    >
      <LegalLedger
        version="3.0"
        lastUpdated="2026-11-23"
        scope="boxode.org, DuneUI, ClearCut Studio & Looma One"
        highlights={PRIVACY_HIGHLIGHTS}
        sections={PRIVACY_SECTIONS}
        activeSlug="privacy"
      />
    </PageShell>
  );
}
