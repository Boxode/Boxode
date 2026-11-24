"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, GitPullRequest } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { QuickstartDock } from "./QuickstartDock";
import { ContributionPaths } from "./ContributionPaths";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CommunitySection() {
  return (
    <section id="community" className="relative z-[var(--z-content)] py-24 sm:py-32">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE_ORBITAL }}
          className="liquid-glass relative overflow-hidden rounded-[28px] border-[rgba(125,211,252,0.22)] bg-[linear-gradient(155deg,rgba(10,20,40,0.88)_0%,rgba(6,11,24,0.92)_55%,rgba(12,26,48,0.88)_100%)] p-6 sm:p-10 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="orbital-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_85%_80%_at_25%_30%,#000_25%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -bottom-32 h-[420px] w-[420px] rounded-full border border-dashed border-[#38BDF8]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 h-[280px] w-[280px] rounded-full border border-[#818CF8]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/4 h-[320px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,rgba(129,140,248,0.08)_45%,transparent_72%)] blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-cyan)] bg-[rgba(56,189,248,0.12)] px-3.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--cyan-bright)]">
                    <GitPullRequest size={12} />
                    <span>SECTOR 05 // OPEN-SOURCE DOCK</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--emerald-bright)]">
                    <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                    <span>ACCEPTING PRs &amp; RFCs</span>
                  </span>
                </div>

                <h2 className="mt-6 font-display text-balance text-3xl font-bold tracking-[-0.035em] text-[var(--text)] sm:text-5xl lg:leading-[1.06]">
                  Ship in the open.{" "}
                  <span className="font-serif text-[1.1em] font-normal italic bg-gradient-to-r from-[#FFFFFF] via-[#BAE6FD] to-[#38BDF8] bg-clip-text text-transparent">
                    Orbit with us.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[var(--muted-strong)]">
                  Boxode thrives on engineers and designers who care deeply about craft. Fork a
                  repository, open an architectural RFC, or back our independent roadmap—every
                  commit pushes the ecosystem forward.
                </p>
              </div>

              <QuickstartDock />

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://github.com/Boxode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--text)] px-7 text-sm font-medium text-[#04060C] transition-all hover:bg-white hover:shadow-[0_0_38px_-4px_rgba(56,189,248,0.75)]"
                >
                  <GitHubIcon size={16} />
                  <span>Explore on GitHub</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-medium)] bg-[#071022]/85 px-6 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-cyan)] hover:bg-[#0B1730]"
                >
                  <span>Collaboration &amp; Sponsorship</span>
                </Link>
              </div>
            </div>

            <ContributionPaths />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
