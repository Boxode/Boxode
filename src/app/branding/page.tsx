import type { Metadata } from "next";
import { PageShell } from "@/components/ui/PageShell";
import { BrandKit } from "@/features/branding/BrandKit";

export const metadata: Metadata = {
  title: "Branding & Press Kit",
  description:
    "Official Boxode SVG logos, cosmic color tokens, typography system, and open-source brand usage guidelines.",
};

export default function BrandingPage() {
  return (
    <PageShell
      eyebrow="IDENTITY // BRANDING"
      title="Brand guidelines &"
      titleAccent="press kit."
      description="Official vector assets, color spectrum tokens, and typography standards for the Boxode open-source division."
    >
      <BrandKit />
    </PageShell>
  );
}
