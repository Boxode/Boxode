"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BOXODE_PROJECTS, type ProjectAura } from "@/data/ecosystem";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AURA_DOT: Record<ProjectAura, string> = {
  flare: "bg-[#ff5a1f] shadow-[0_0_10px_rgba(255,90,31,0.9)]",
  solar: "bg-[#ffc93c] shadow-[0_0_10px_rgba(255,201,60,0.9)]",
  ion: "bg-[#b8f23b] shadow-[0_0_10px_rgba(184,242,59,0.9)]",
  nebula: "bg-[#c86bff] shadow-[0_0_10px_rgba(200,107,255,0.9)]",
};

const AURA_BAR: Record<ProjectAura, string> = {
  flare: "bg-[#ff5a1f]",
  solar: "bg-[#ffc93c]",
  ion: "bg-[#b8f23b]",
  nebula: "bg-[#c86bff]",
};

interface HeroQuickLaunchProps {
  activeId: string;
  onHighlight: (id: string) => void;
}

/**
 * Launch bay: four docking slots. Hovering or focusing one retunes the hero planet's aura.
 */
export function HeroQuickLaunch({ activeId, onHighlight }: HeroQuickLaunchProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.4, ease: EASE_ORBITAL }}
    >
      <div className="mb-3 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--muted)]">
        <span>Launch bay // live tools</span>
        <span className="hidden sm:inline">Hover to retune the planet · Click to open</span>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-2 lg:grid-cols-4">
        {BOXODE_PROJECTS.map((project, i) => {
          const isHighlighted = project.id === activeId;
          return (
            <a
              key={project.id}
              href={project.websiteUrl ?? project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => onHighlight(project.id)}
              onFocus={() => onHighlight(project.id)}
              className={`group relative flex flex-col justify-between gap-5 bg-[#09080b]/92 p-5 backdrop-blur-md transition-colors ${
                isHighlighted ? "bg-[#14111a]/95" : "hover:bg-[#100e14]/95"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] origin-left transition-transform duration-500 ease-[var(--ease-orbital)] ${AURA_BAR[project.aura]} ${
                  isHighlighted ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[0.65rem] text-[var(--muted)]">
                  <span>SLOT {String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--flare-bright)]"
                  />
                </div>
                <span className="mt-3 inline-flex items-center gap-2.5 font-display text-3xl font-extrabold uppercase leading-none text-[var(--text)]">
                  <span className={`h-2 w-2 rounded-full ${AURA_DOT[project.aura]}`} />
                  {project.name}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted-strong)]">
                  {project.shortHook}
                </p>
              </div>

              <div className="flex items-center justify-between font-mono text-[0.68rem] text-[var(--muted)]">
                <span>{project.license}</span>
                <span className="text-[var(--flare-bright)]">
                  {(project.websiteUrl ?? project.repoUrl).replace("https://", "")}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </motion.div>
  );
}
