import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { ContributeHub } from "@/features/contribute/ContributeHub";

export const metadata: Metadata = {
  title: "Contribute & Collaborate",
  description:
    "Contributor onboarding workflow, repository contribution matrix, PR quality bar, and independent open-source sponsorship for Boxode.",
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="DIVISION // CONTRIBUTE & COLLABORATE"
      title="Contribute &"
      titleAccent="collaborate."
      description="Boxode operates openly on GitHub. Whether you are shipping your first pull request, reporting an edge case, proposing an RFC, or sponsoring independent open source—start here."
    >
      <ContributeHub />
    </PageShell>
  );
}
