"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { QuickstartDock } from "./QuickstartDock";
import { ContributionPaths } from "./ContributionPaths";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CommunitySection() {
  return (
    <section
      id="contribute"
      className="relative z-[var(--z-content)] overflow-clip bg-[#0b0a0e] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="nebula-mesh pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]"
      />
      <div className="relative mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <div aria-hidden="true" className="ruler-top h-2 w-full" />
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 font-mono text-[0.7rem] uppercase tracking-[0.2em]">
          <span className="text-[var(--muted)]">
            <span className="mr-3 text-[var(--flare)]">04</span>Orbital Dock
          </span>
          <span className="inline-flex items-center gap-2 text-[var(--ion-bright)]">
            <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--ion)]" />
            Accepting PRs &amp; RFCs
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE_ORBITAL }}
          className="mt-8 text-[clamp(2.3rem,7.6vw,7.5rem)] leading-[0.84] whitespace-nowrap font-black text-[var(--text)]"
        >
          Ship in the open.
          <span className="block text-[var(--flare)]">Orbit with us.</span>
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            <p className="max-w-xl text-pretty text-base leading-relaxed text-[var(--muted-strong)]">
              Boxode thrives on engineers and designers who care deeply about craft. Fork a
              repository, open an architectural RFC, or back our independent roadmap—every commit
              pushes the ecosystem forward.
            </p>

            <QuickstartDock />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/Boxode"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2.5 rounded-[var(--radius-sm)] bg-[var(--flare)] px-6 text-sm font-semibold text-[#060608] transition-all hover:bg-[var(--flare-bright)] hover:shadow-[0_0_44px_-6px_rgba(255,90,31,0.8)]"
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
                className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-bright)] px-6 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--flare)]"
              >
                <span>Collaboration &amp; Sponsorship</span>
              </Link>
            </div>
          </div>

          <ContributionPaths />
        </div>
      </div>
    </section>
  );
}
