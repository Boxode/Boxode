"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, FileCode2, HeartHandshake } from "lucide-react";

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
    aura: "flare" as const,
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
    aura: "nebula" as const,
    icon: FileCode2,
  },
  {
    code: "03 // PARTNERSHIPS",
    title: "Sponsorship & Backing",
    description:
      "GitHub Sponsors is currently planned in Orbit 05. Reach out directly if you'd like to back development or discuss tooling partnerships.",
    tag: "Sponsors · Opening Soon",
    href: "/contact",
    external: false,
    aura: "ion" as const,
    icon: HeartHandshake,
  },
];

export function ContributionPaths() {
  return (
    <ul className="flex flex-col border-t border-[var(--border-medium)] lg:col-span-5">
      {CONTRIBUTION_PATHS.map((path, idx) => {
        const Icon = path.icon;
        const row = (
          <div className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-5 border-b border-[var(--border-medium)] py-6 transition-colors hover:bg-[var(--surface)] sm:px-3">
            <span className="font-display text-5xl leading-[0.8] font-black text-[var(--border-bright)] transition-colors group-hover:text-[var(--flare)]">
              0{idx + 1}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                <Icon size={12} />
                {path.code.split("// ")[1]}
              </div>
              <h3 className="mt-1.5 text-[1.9rem] leading-[0.95] font-extrabold text-[var(--text)]">
                {path.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-strong)]">
                {path.description}
              </p>
              <span className="mt-3 inline-block font-mono text-xs text-[var(--flare-bright)]">
                {path.tag}
              </span>
            </div>
            <ArrowUpRight
              size={18}
              className="mt-1 text-[var(--muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--flare-bright)]"
            />
          </div>
        );

        return (
          <motion.li
            key={path.code}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: idx * 0.07, ease: EASE_ORBITAL }}
          >
            {path.external ? (
              <a href={path.href} target="_blank" rel="noopener noreferrer" className="block">
                {row}
              </a>
            ) : (
              <Link href={path.href} className="block">
                {row}
              </Link>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}
