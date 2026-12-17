"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy, Radio } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { BOXODE_PROJECTS } from "@/data/ecosystem";
import { useClipboard } from "@/lib/use-clipboard";
import { FooterBackdrop, FooterHorizonArc } from "./FooterAtmosphere";
import { SystemStatusBadge } from "./SystemStatusBadge";

export function Footer() {
  const { copiedKey, copy } = useClipboard();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-[var(--z-content)] overflow-clip border-t border-[var(--border-subtle)] bg-[var(--bg)]">
      <FooterBackdrop />

      <div className="relative z-20 mx-auto max-w-[var(--container-max)] px-4 pt-14 pb-16 sm:px-6 lg:pt-16 lg:pb-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.14em]">
            <SystemStatusBadge />
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span className="inline-flex items-center gap-1.5 text-[var(--flare-bright)]">
              <Radio size={11} />
              <span>BOXODE // OPEN-SOURCE DIVISION</span>
            </span>
          </div>

          <a
            href="#overview"
            className="group inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-medium)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--flare)] hover:text-[var(--flare-bright)]"
          >
            <span>Back to Top</span>
            <ArrowUp
              size={12}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div className="relative">

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <Link href="/" className="inline-flex items-center">
                <img src="/svg/WLWT.svg" alt="Boxode" width={132} height={30} className="h-7 w-auto" />
              </Link>

              <p className="max-w-sm text-sm leading-relaxed text-[var(--muted-strong)]">
                An independent open-source software division crafting architectural UI primitives,
                local-first applications, and privacy-respecting creative tools.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => copy("gh repo list Boxode", "footer")}
                  className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[#09080b]/90 px-3 font-mono text-[0.7rem] text-[var(--muted-strong)] transition-colors hover:border-[var(--flare)] hover:text-[var(--text)]"
                >
                  <span className="text-[var(--flare)]">$</span>
                  <span>gh repo list Boxode</span>
                  {copiedKey === "footer" ? (
                    <Check size={12} className="text-[var(--ion-bright)]" />
                  ) : (
                    <Copy size={12} className="opacity-70" />
                  )}
                </button>

                <a
                  href="https://github.com/Boxode"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Boxode on GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[#141118]/80 text-[var(--muted-strong)] transition-colors hover:border-[var(--flare)] hover:text-[var(--text)]"
                >
                  <GitHubIcon size={16} />
                </a>

                <a
                  href="https://x.com/BoxodeHQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Boxode on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[#141118]/80 font-mono text-xs font-semibold text-[var(--muted-strong)] transition-colors hover:border-[var(--flare)] hover:text-[var(--text)]"
                >
                  𝕏
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
                Ecosystem
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {BOXODE_PROJECTS.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.websiteUrl ?? project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight
                        size={12}
                        className="opacity-45 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--flare-bright)] group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
                Division
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: "About", href: "/about" },
                  { label: "Blog", href: "/blog" },
                  { label: "Branding", href: "/branding" },
                  { label: "Mission Log", href: "/#roadmap" },
                  { label: "Contribute", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
                Trust &amp; Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/privacy" className="text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]">
                    Terms &amp; Licensing
                  </Link>
                </li>
                <li>
                  <Link href="/security" className="text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]">
                    Security Policy
                  </Link>
                </li>
                <li>
                  <a href="https://github.com/Boxode" target="_blank" rel="noopener noreferrer" className="text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]">
                    GitHub Org
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none mt-16 -mb-[0.14em] flex h-[clamp(3rem,17.6vw,17.5rem)] select-none justify-center overflow-hidden"
        >
          <span className="whitespace-nowrap bg-gradient-to-b from-[#efeae0] via-[#ff8a5b] to-[#ff5a1f]/0 bg-clip-text font-[family-name:var(--font-wordmark)] text-[clamp(3rem,17.6vw,17.5rem)] leading-[1.05] font-black tracking-[-0.04em] text-transparent">
            Boxode
          </span>
        </div>
      </div>

      <div className="relative z-20 mx-auto max-w-[var(--container-max)] px-4 pb-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-center font-mono text-xs text-[var(--muted)] sm:flex-row sm:text-left">
          <p>© {year} Boxode Open-Source Division · boxode.org</p>
          <p className="text-[var(--flare-bright)]">BUILT IN PUBLIC · MIT &amp; OPEN CORE · BOXODE.ORG</p>
        </div>
      </div>

      <FooterHorizonArc />
    </footer>
  );
}
