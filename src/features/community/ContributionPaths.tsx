"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, FileCode2, HeartHandshake } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CONTRIBUTION_PATHS = [
  {
    code: "01 // PULL REQUESTS",
    title: "Contribute Code",
    description:
      "Ship components, optimize WASM/Rust pipelines, or refine accessibility across DuneUI, DuneUI Icons, ClearCut Studio, and Looma One.",
    tag: "MIT & Open Core",
    href: "https://github.com/Boxode",
    external: true,
    aura: "cyan" as const,
    icon: Code2,
  },
  {
    code: "02 // ARCHITECTURE",
    title: "Propose RFCs & Ideas",
    description:
      "Help shape upcoming primitives, 24×24 geometric glyphs, or specs for @boxode/cli via GitHub.",
    tag: "Open Governance",
    href: "https://github.com/FabianHermar",
    external: true,
    aura: "violet" as const,
    icon: FileCode2,
  },
  {
    code: "03 // PARTNERSHIPS",
    title: "Sponsorship & Backing",
    description:
      "GitHub Sponsors is currently planned in Orbit 04. Reach out directly if you'd like to back development or discuss tooling partnerships.",
    tag: "Sponsors · Opening Soon",
    href: "/contact",
    external: false,
    aura: "emerald" as const,
    icon: HeartHandshake,
  },
];

export function ContributionPaths() {
  return (
    <div className="flex flex-col gap-3.5 lg:col-span-5">
      {CONTRIBUTION_PATHS.map((path, idx) => {
        const Icon = path.icon;
        const card = (
          <LiquidGlassCard aura={path.aura} interactive className="h-full">
            <div className="flex items-start gap-4 p-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-medium)] bg-[#060E1F] text-[var(--cyan-bright)]">
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--muted)]">
                    {path.code}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-[var(--muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cyan-bright)]"
                  />
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-[var(--text)]">
                  {path.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-strong)]">
                  {path.description}
                </p>
                <div className="mt-3">
                  <span className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[#040812] px-2.5 py-0.5 font-mono text-xs text-[var(--cyan-bright)]">
                    {path.tag}
                  </span>
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        );

        return (
          <motion.div
            key={path.code}
            initial={{ opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_ORBITAL }}
          >
            {path.external ? (
              <a href={path.href} target="_blank" rel="noopener noreferrer" className="block">
                {card}
              </a>
            ) : (
              <Link href={path.href} className="block">
                {card}
              </Link>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
