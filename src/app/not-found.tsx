import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center px-4 py-32">
      <div className="mx-auto flex max-w-lg flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-flare)] bg-[rgba(255,90,31,0.1)] px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
          <Compass size={13} />
          <span>SIGNAL LOST // 404</span>
        </div>

        <h1 className="mt-6 text-4xl font-medium tracking-[-0.03em] text-[var(--text)] sm:text-5xl">
          Coordinates{" "}
          <span className="font-serif italic font-normal text-[var(--flare-bright)]">
            out of orbit.
          </span>
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          The page or repository route you requested doesn&rsquo;t exist in the Boxode
          constellation. Return to mission control to explore our open-source ecosystem.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--text)] px-6 text-sm font-medium text-[#060608] transition-colors hover:bg-white"
        >
          <ArrowLeft size={15} />
          <span>Return to Boxode</span>
        </Link>
      </div>
    </section>
  );
}
