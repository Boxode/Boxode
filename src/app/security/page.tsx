import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { LegalLedger } from "@/components/ui/LegalLedger";
import { SECURITY_HIGHLIGHTS, SECURITY_SECTIONS } from "@/data/legal/security";

export const metadata: Metadata = {
  title: "Security Policy",
  description:
    "Responsible vulnerability disclosure, severity SLAs, defense-in-depth architecture, and supply-chain hygiene for Boxode.",
};

export default function SecurityPage() {
  return (
    <PageShell
      eyebrow="TRUST // SECURITY POLICY"
      title="Security &"
      titleAccent="responsible disclosure."
      description="How we harden Boxode's open-source stack, isolate local workloads, and partner with security researchers to resolve vulnerabilities responsibly."
    >
      <LegalLedger
        version="3.0"
        lastUpdated="2026-11-23"
        scope="boxode.org & All Boxode Repositories"
        highlights={SECURITY_HIGHLIGHTS}
        sections={SECURITY_SECTIONS}
        activeSlug="security"
      />
    </PageShell>
  );
}
