import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Cpu, Layers, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/ui/PageShell";
import { InstrumentPanel } from "@/components/ui/InstrumentPanel";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { BOXODE_PROJECTS } from "@/data/ecosystem";
import {
  ABOUT_HIGHLIGHTS,
  ENGINEERING_STANDARDS,
  EVOLUTION_TIMELINE,
} from "@/data/about";

export const metadata: Metadata = {
  title: "About Boxode",
  description:
    "The origin, engineering standards, ecosystem directory, and stewardship model behind Boxode—an independent open-source software division.",
};

const PILLARS = [
  {
    icon: Layers,
    code: "01 // STRUCTURE",
    title: "80/20 Branded-House Discipline",
    body: "80% shared engineering rigor—strict TypeScript, accessible semantics, security audits, and adaptive performance—paired with 20% distinctive identity tailored to each tool's craft.",
    aura: "flare" as const,
  },
  {
    icon: ShieldCheck,
    code: "02 // SOVEREIGNTY",
    title: "User-Owned Compute & Data",
    body: "Modern browsers and personal hardware are extraordinarily capable. We push AI inference, image editing, and document engines to your own machine instead of renting it back from the cloud.",
    aura: "ion" as const,
  },
  {
    icon: Cpu,
    code: "03 // LONGEVITY",
    title: "Standards Over Hype",
    body: "We build directly on durable web and native primitives—HTML, CSS custom properties, SVG, WebAssembly, and Rust—so every tool remains fast and maintainable years from now.",
    aura: "nebula" as const,
  },
];

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="DIVISION // ABOUT BOXODE"
      title="Independent open source,"
      titleAccent="engineered to endure."
      description="Boxode is an independent open-source software division founded by Fabian Hermar—unifying architectural UI primitives, local-first creative software, and native productivity tools under one engineering standard."
    >
      <div className="space-y-16">
        {/* Status Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-medium)] bg-[#0b0a0e]/90 px-5 py-3.5 font-mono text-[0.7rem] text-[var(--muted-strong)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[var(--ion-bright)]">
              <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--ion)]" />
              INDEPENDENT COLLECTIVE
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span>4 CORE PROJECTS · MIT &amp; OPEN CORE</span>
          </div>
          <span className="text-[var(--flare-bright)]">BOXODE.ORG // REV 3.0</span>
        </div>

        {/* Executive Metrics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-[14px] border border-[var(--border-subtle)] bg-[#100e0f]/85 p-5"
            >
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                {item.label}
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                {item.value}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-strong)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Core Pillars */}
        <section>
          <div className="mb-6">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
              01 // PHILOSOPHY
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
              How the Division Operates
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <InstrumentPanel key={pillar.code} aura={pillar.aura}>
                  <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-medium)] bg-[var(--surface)] text-[var(--flare-bright)]">
                          <Icon size={18} />
                        </span>
                        <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                          {pillar.code}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[var(--text)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </InstrumentPanel>
              );
            })}
          </div>
        </section>

        {/* Evolution Timeline */}
        <section>
          <div className="mb-6">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
              02 // EVOLUTION
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
              From Visual Practice to Open-Source Collective
            </h2>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] rounded-[18px] border border-[var(--border-subtle)] bg-[#0b0a0e]/85">
            {EVOLUTION_TIMELINE.map((step) => (
              <div
                key={step.phase}
                className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:p-7"
              >
                <div className="sm:col-span-3">
                  <div className="font-mono text-xs font-semibold text-[var(--flare-bright)]">
                    {step.phase}
                  </div>
                  <div className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[var(--muted)]">
                    {step.period}
                  </div>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-strong)]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shared Engineering Guarantees Table */}
        <section>
          <div className="mb-6">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
              03 // SHARED GUARANTEES
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
              Engineering Baseline Across Every Project
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[16px] border border-[var(--border-medium)] bg-[#09080b]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[#100e13] font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--flare-bright)]">
                  <th className="px-5 py-3.5 font-medium">Standard</th>
                  <th className="px-5 py-3.5 font-medium">How We Implement It</th>
                  <th className="px-5 py-3.5 font-medium">Why It Matters for Users</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {ENGINEERING_STANDARDS.map((row) => (
                  <tr key={row.standard} className="hover:bg-[var(--surface)]">
                    <td className="px-5 py-4 font-mono font-semibold text-[var(--text)]">
                      {row.standard}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-[var(--muted-strong)]">
                      {row.implementation}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-[var(--muted)]">
                      {row.benefit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Constellation Directory */}
        <section>
          <div className="mb-6">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
              04 // ACTIVE DIRECTORY
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
              Projects Under Boxode Stewardship
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {BOXODE_PROJECTS.map((proj) => (
              <InstrumentPanel key={proj.id} aura={proj.aura}>
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[0.64rem] text-[var(--muted)]">
                      <span className="uppercase tracking-[0.12em] text-[var(--flare-bright)]">
                        {proj.categoryLabel}
                      </span>
                      <span>
                        {proj.version} · {proj.license}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[var(--text)]">
                      {proj.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-strong)]">
                      {proj.tagline}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs">
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text)] hover:text-[var(--flare-bright)]"
                    >
                      <GitHubIcon size={13} />
                      <span>Repository</span>
                    </a>
                    {proj.websiteUrl && (
                      <a
                        href={proj.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--flare-bright)] hover:underline"
                      >
                        <span>{proj.websiteUrl.replace("https://", "")}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </InstrumentPanel>
            ))}
          </div>
        </section>

        {/* Founder & Stewardship Card */}
        <InstrumentPanel aura="flare">
          <div className="grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--flare-bright)]">
                <Compass size={13} />
                <span>FOUNDER &amp; STEWARDSHIP</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                Built in public by Fabian Hermar &amp; contributors
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base">
                Every release, roadmap decision, and architectural write-up happens openly. Explore
                our brand guidelines, read our engineering log, or jump straight into contributing.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/FabianHermar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--text)] px-5 text-xs font-medium text-[#060608] transition-colors hover:bg-white"
                >
                  <GitHubIcon size={14} />
                  <span>@FabianHermar</span>
                  <ArrowUpRight size={13} />
                </a>
                <Link
                  href="/branding"
                  className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[var(--surface)] px-5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-flare)]"
                >
                  <span>Branding &amp; Press Kit</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[var(--surface)] px-5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-flare)]"
                >
                  <span>Contribute</span>
                </Link>
              </div>
            </div>

            <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[#09080b]/85 p-5 font-mono text-xs lg:col-span-4">
              <div className="text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                ORGANIZATION METADATA
              </div>
              <dl className="mt-4 space-y-3">
                <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2.5">
                  <dt className="text-[var(--muted)]">Domain</dt>
                  <dd className="text-[var(--text)]">boxode.org</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2.5">
                  <dt className="text-[var(--muted)]">GitHub</dt>
                  <dd className="text-[var(--flare-bright)]">github.com/Boxode</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2.5">
                  <dt className="text-[var(--muted)]">X / Twitter</dt>
                  <dd className="text-[var(--text)]">@BoxodeHQ</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--muted)]">Governance</dt>
                  <dd className="text-[var(--ion-bright)]">Open &amp; Independent</dd>
                </div>
              </dl>
            </div>
          </div>
        </InstrumentPanel>
      </div>
    </PageShell>
  );
}
