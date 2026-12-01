"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy, Radio } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { BOXODE_PROJECTS } from "@/data/ecosystem";
import { useClipboard } from "@/lib/use-clipboard";
import { FooterBackdrop, FooterHorizonArc } from "./FooterAtmosphere";

export function Footer() {
  const { copiedKey, copy } = useClipboard();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-[var(--z-content)] overflow-clip bg-[linear-gradient(180deg,#04060c_0%,#04060c_14%,#071225_44%,#0d2644_78%,#15426b_100%)]">
      <FooterBackdrop />

      <div className="relative z-20 mx-auto max-w-[var(--container-max)] px-4 pt-16 pb-28 sm:px-6 lg:pt-20 lg:pb-36">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[rgba(125,211,252,0.18)] bg-[#060E1E]/75 px-4 py-3 backdrop-blur-xl sm:px-5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.14em]">
            <span className="inline-flex items-center gap-2 text-[var(--emerald-bright)]">
              <span className="orbital-beacon h-2 w-2 rounded-full bg-[var(--emerald)]" />
              <span>ALL SYSTEMS ORBITAL</span>
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span className="inline-flex items-center gap-1.5 text-[var(--cyan-bright)]">
              <Radio size={11} />
              <span>BOXODE // OPEN-SOURCE DIVISION</span>
            </span>
          </div>

          <a
            href="#overview"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[rgba(125,211,252,0.22)] bg-[#0A1730]/80 px-3 py-1 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan-bright)]"
          >
            <span>Back to Top</span>
            <ArrowUp
              size={12}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div className="liquid-glass relative overflow-hidden rounded-[24px] border-[rgba(125,211,252,0.2)] bg-[linear-gradient(160deg,rgba(11,22,42,0.78)_0%,rgba(6,13,27,0.86)_100%)] p-7 sm:p-10 lg:p-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/70 to-transparent"
          />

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
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[rgba(125,211,252,0.2)] bg-[#040915]/90 px-3 font-mono text-[0.7rem] text-[var(--muted-strong)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--text)]"
                >
                  <span className="text-[var(--cyan)]">$</span>
                  <span>gh repo list Boxode</span>
                  {copiedKey === "footer" ? (
                    <Check size={12} className="text-[var(--emerald-bright)]" />
                  ) : (
                    <Copy size={12} className="opacity-70" />
                  )}
                </button>

                <a
                  href="https://github.com/Boxode"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Boxode on GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(125,211,252,0.18)] bg-[#081327]/80 text-[var(--muted-strong)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--text)]"
                >
                  <GitHubIcon size={16} />
                </a>

                <a
                  href="https://x.com/BoxodeHQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Boxode on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(125,211,252,0.18)] bg-[#081327]/80 font-mono text-xs font-semibold text-[var(--muted-strong)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--text)]"
                >
                  𝕏
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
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
                        className="opacity-45 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cyan-bright)] group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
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
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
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

        <div aria-hidden="true" className="pointer-events-none mt-10 flex select-none justify-center overflow-hidden px-2">
          <span className="w-full whitespace-nowrap text-center font-display text-[clamp(1.9rem,10.8vw,9rem)] font-extrabold leading-none tracking-[0.03em] sm:tracking-[0.06em] bg-gradient-to-b from-[#BAE6FD]/22 via-[#38BDF8]/10 to-transparent bg-clip-text text-transparent">
            BOXODE
          </span>
        </div>
      </div>

      <div className="relative z-20 mx-auto max-w-[var(--container-max)] px-4 pb-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[rgba(125,211,252,0.18)] pt-6 text-center font-mono text-xs text-[#B6C7DE] sm:flex-row sm:text-left">
          <p>© {year} Boxode Open-Source Division · boxode.org</p>
          <p className="text-[var(--cyan-bright)]">BUILT IN PUBLIC · MIT &amp; OPEN CORE · BOXODE.ORG</p>
        </div>
      </div>

      <FooterHorizonArc />
    </footer>
  );
}
