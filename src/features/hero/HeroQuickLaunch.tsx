"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BOXODE_PROJECTS, type ProjectAura } from "@/data/ecosystem";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AURA_DOT: Record<ProjectAura, string> = {
  cyan: "bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.8)]",
  amber: "bg-[#F59E0B] shadow-[0_0_10px_rgba(245,158,11,0.8)]",
  emerald: "bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.8)]",
  violet: "bg-[#818CF8] shadow-[0_0_10px_rgba(129,140,248,0.8)]",
};

interface HeroQuickLaunchProps {
  activeId: string;
  onHighlight: (id: string) => void;
}

/**
 * Compact 1-click product launch dock replacing the duplicated project inspector.
 * Hovering or focusing any tool shifts the 3D Tesseract aura in real time.
 */
export function HeroQuickLaunch({ activeId, onHighlight }: HeroQuickLaunchProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.38, ease: EASE_ORBITAL }}
      className="mx-auto mt-14 max-w-5xl"
    >
      <div className="liquid-glass overflow-hidden rounded-[var(--radius-lg)] border-[var(--border-medium)]">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#060A15]/90 px-4 py-2.5 font-mono text-xs text-[var(--muted-strong)]">
          <span>DIRECT LAUNCH // LIVE TOOLS</span>
          <span className="hidden text-[var(--muted)] sm:inline">
            Hover to sync Tesseract · Click to open
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {BOXODE_PROJECTS.map((project) => {
            const isHighlighted = project.id === activeId;
            return (
              <a
                key={project.id}
                href={project.websiteUrl ?? project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => onHighlight(project.id)}
                onFocus={() => onHighlight(project.id)}
                className={`group flex flex-col justify-between p-4 transition-colors sm:p-5 ${
                  isHighlighted ? "bg-white/[0.045]" : "hover:bg-white/[0.035]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-display text-sm font-bold text-[var(--text)]">
                      <span className={`h-2 w-2 rounded-full ${AURA_DOT[project.aura]}`} />
                      {project.name}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cyan-bright)]"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted-strong)]">
                    {project.shortHook}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between font-mono text-xs text-[var(--muted)]">
                  <span>{project.license}</span>
                  <span className="text-[var(--cyan-bright)]">
                    {(project.websiteUrl ?? project.repoUrl).replace("https://", "")}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
