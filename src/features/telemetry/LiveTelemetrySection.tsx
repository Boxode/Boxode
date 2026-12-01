import { ArrowUpRight, GitFork, History, PackageCheck, Star } from "lucide-react";
import { getLiveGitHubTelemetry } from "@/lib/github-telemetry";

function formatShortDate(iso: string | null): string {
  if (!iso) return "Active";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "Active";
  }
}

export async function LiveTelemetrySection() {
  const telemetry = await getLiveGitHubTelemetry();

  const cards = [
    {
      icon: Star,
      value: telemetry.synced && telemetry.totalStars !== null ? String(telemetry.totalStars) : "Live",
      label: "GitHub Stars",
      detail: telemetry.synced
        ? `Synced across ${telemetry.publicReposCount} public repos`
        : "View live stars on GitHub",
    },
    {
      icon: GitFork,
      value: telemetry.synced && telemetry.totalForks !== null ? String(telemetry.totalForks) : "Open",
      label: "Community Forks",
      detail: "MIT & Open Core repositories",
    },
    {
      icon: History,
      value: formatShortDate(telemetry.latestPushIso),
      label: "Latest Activity",
      detail: "Last verified repository push",
    },
    {
      icon: PackageCheck,
      value: "4 Tools",
      label: "Shipped Ecosystem",
      detail: "DuneUI · Icons · ClearCut · Looma",
    },
  ];

  return (
    <section
      aria-labelledby="live-telemetry-heading"
      className="relative z-[var(--z-content)] border-y border-[var(--border-subtle)] bg-[#050811]/85 py-12"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="live-telemetry-heading"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--cyan-bright)]"
          >
            <span className="orbital-beacon h-2 w-2 rounded-full bg-[var(--emerald)]" />
            <span>Live GitHub Telemetry</span>
          </h2>
          <a
            href="https://github.com/FabianHermar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted-strong)] transition-colors hover:text-[var(--cyan-bright)]"
          >
            <span>Verify on GitHub</span>
            <ArrowUpRight size={12} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-[14px] border border-[var(--border-subtle)] bg-[#070C18]/90 p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="font-mono text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
                    {card.value}
                  </div>
                  <Icon size={16} className="text-[var(--cyan)] opacity-80" />
                </div>
                <div className="mt-2 text-sm font-medium text-[var(--muted-strong)]">
                  {card.label}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--muted)]">{card.detail}</div>
              </div>
            );
          })}
        </div>

        {/* Honest Community Adoption Callout (no fabricated testimonials) */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--border-subtle)] bg-[#060B16]/90 px-5 py-3.5 text-xs">
          <p className="text-[var(--muted-strong)]">
            <strong className="font-mono uppercase tracking-[0.1em] text-[var(--text)]">
              Built with Boxode?
            </strong>{" "}
            Shipping DuneUI, DuneUI Icons, or ClearCut Studio in production? Share your project to
            be featured in our public showcase.
          </p>
          <a
            href="https://github.com/Boxode"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[var(--cyan-bright)] hover:underline"
          >
            <span>Submit your project</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}
