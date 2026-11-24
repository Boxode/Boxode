import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface PageShellProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
}

/**
 * Shared aerospace-editorial shell for all institutional, blog, and brand pages.
 */
export function PageShell({
  eyebrow,
  title,
  titleAccent,
  description,
  backHref = "/",
  backLabel = "Back to Launchpad",
  children,
}: PageShellProps) {
  return (
    <div className="relative overflow-clip pt-32 pb-24 sm:pt-36 sm:pb-32">
      {/* Subtle atmospheric zenith glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(129,140,248,0.06)_48%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orbital-grid pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_25%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)] transition-colors hover:text-[var(--cyan-bright)]"
        >
          <ArrowLeft size={13} />
          <span>{backLabel}</span>
        </Link>

        <header className="mt-8 max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-cyan)] bg-[rgba(56,189,248,0.1)] px-3.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.15em] text-[var(--cyan-bright)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="mt-5 font-display text-balance text-4xl font-bold tracking-[-0.035em] text-[var(--text)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {title}{" "}
            {titleAccent && (
              <span className="font-serif text-[1.08em] font-normal italic bg-gradient-to-r from-[#FFFFFF] via-[#BAE6FD] to-[#38BDF8] bg-clip-text text-transparent">
                {titleAccent}
              </span>
            )}
          </h1>

          <p className="mt-5 text-pretty text-base leading-relaxed text-[var(--muted-strong)] sm:text-lg">
            {description}
          </p>
        </header>

        <div className="mt-14">{children}</div>
      </div>
    </div>
  );
}
