import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { LegalLedger } from "@/components/ui/LegalLedger";
import { TERMS_HIGHLIGHTS, TERMS_SECTIONS } from "@/data/legal/terms";

export const metadata: Metadata = {
  title: "Terms & Open-Source Licensing",
  description:
    "Comprehensive open-source license matrix, trademark guidelines, inbound contribution terms, and legal disclaimers for Boxode.",
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="LEGAL // TERMS & LICENSING"
      title="Terms &"
      titleAccent="open-source licensing."
      description="Clear, developer-first licensing terms, trademark protections, and contribution guidelines across the entire Boxode constellation."
    >
      <LegalLedger
        version="3.0"
        lastUpdated="2026-11-23"
        scope="MIT / Open Core Repositories & boxode.org"
        highlights={TERMS_HIGHLIGHTS}
        sections={TERMS_SECTIONS}
        activeSlug="terms"
      />
    </PageShell>
  );
}
