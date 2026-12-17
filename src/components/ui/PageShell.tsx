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
    <div className="relative overflow-clip pt-28 pb-24 sm:pt-32 sm:pb-32">
      <div aria-hidden="true" className="nebula-mesh pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-70" />
      <div
        aria-hidden="true"
        className="orbital-grid pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-35 [mask-image:radial-gradient(ellipse_75%_70%_at_30%_10%,#000_20%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)] transition-colors hover:text-[var(--flare-bright)]"
        >
          <ArrowLeft size={13} />
          <span>{backLabel}</span>
        </Link>

        <header className="mt-10">
          <div aria-hidden="true" className="ruler-top h-2 w-full" />
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 pt-6 lg:grid-cols-12">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-[var(--flare-bright)] lg:col-span-2">
              {eyebrow}
            </p>
            <h1 className="text-balance text-[2.9rem] leading-[0.88] text-[var(--text)] sm:text-7xl lg:col-span-7 lg:text-[6rem]">
              {title}
              {titleAccent && (
                <>
                  {" "}
                  <span className="text-[var(--flare)]">{titleAccent}</span>
                </>
              )}
            </h1>
            <p className="max-w-md self-end text-pretty text-base leading-relaxed text-[var(--muted-strong)] lg:col-span-3">
              {description}
            </p>
          </div>
        </header>

        <div className="mt-14">{children}</div>
      </div>
    </div>
  );
}
