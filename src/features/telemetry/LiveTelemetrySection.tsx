import { ArrowUpRight } from "lucide-react";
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
      value: telemetry.synced && telemetry.totalStars !== null ? String(telemetry.totalStars) : "Live",
      label: "GitHub Stars",
      detail: telemetry.synced
        ? `Synced across ${telemetry.publicReposCount} public repos`
        : "View live stars on GitHub",
    },
    {
      value: telemetry.synced && telemetry.totalForks !== null ? String(telemetry.totalForks) : "Open",
      label: "Community Forks",
      detail: "MIT & Open Core repositories",
    },
    {
      value: formatShortDate(telemetry.latestPushIso),
      label: "Latest Activity",
      detail: "Last verified repository push",
    },
    {
      value: "4",
      label: "Shipped tools",
      detail: "DuneUI · Icons · ClearCut · Looma",
    },
  ];

  return (
    <section
      aria-labelledby="live-telemetry-heading"
      className="relative z-[var(--z-content)] bg-[#0b0a0e] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="live-telemetry-heading"
            className="inline-flex items-center gap-2.5 font-mono !text-xs font-medium tracking-[0.18em] text-[var(--muted-strong)]"
          >
            <span className="orbital-beacon h-2 w-2 rounded-full bg-[var(--ion)]" />
            <span>Live GitHub telemetry</span>
          </h2>
          <a
            href="https://github.com/FabianHermar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--muted-strong)] transition-colors hover:text-[var(--flare-bright)]"
          >
            <span>Verify on GitHub</span>
            <ArrowUpRight size={12} />
          </a>
        </div>

        <dl className="grid grid-cols-2 border-y border-[var(--border-medium)] lg:grid-cols-4">
          {cards.map((card, i) => (
            <div
              key={card.label}
              className={`relative flex flex-col justify-between gap-6 px-1 py-7 sm:px-6 ${
                i > 0 ? "lg:border-l lg:border-[var(--border-subtle)]" : ""
              } ${i % 2 === 1 ? "border-l border-[var(--border-subtle)] lg:border-l" : ""} ${
                i >= 2 ? "border-t border-[var(--border-subtle)] lg:border-t-0" : ""
              }`}
            >
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--muted)]">
                <span className="mr-2 text-[var(--flare)]">0{i + 1}</span>
                {card.label}
              </dt>
              <dd>
                <div
                  className={`font-display leading-[0.85] font-black text-[var(--text)] ${
                    card.value.length > 6 ? "text-[2.2rem] sm:text-[3.4rem]" : "text-[3.4rem] sm:text-[5rem]"
                  }`}
                >
                  {card.value}
                </div>
                <div className="mt-3 font-mono text-xs text-[var(--muted)]">{card.detail}</div>
              </dd>
            </div>
          ))}
        </dl>

        {/* Honest community-adoption note (no fabricated testimonials) */}
        <p className="mt-6 max-w-3xl text-sm text-[var(--muted-strong)]">
          <strong className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text)]">
            Built with Boxode?
          </strong>{" "}
          Shipping DuneUI, DuneUI Icons, or ClearCut Studio in production? Share your project to be
          featured in our public showcase.{" "}
          <a
            href="https://github.com/Boxode"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[var(--flare-bright)] underline-offset-4 hover:underline"
          >
            Submit your project <ArrowUpRight size={12} />
          </a>
        </p>
      </div>
    </section>
  );
}
