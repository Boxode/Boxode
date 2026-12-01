"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Info } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { ProjectMicroDemo } from "./demos/ProjectMicroDemo";
import type { EcosystemProject, ProjectAura } from "@/data/ecosystem";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AURA_BADGE: Record<ProjectAura, string> = {
  cyan: "border-[rgba(56,189,248,0.3)] bg-[rgba(56,189,248,0.1)] text-[#7DD3FC]",
  emerald: "border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] text-[#6EE7B7]",
  violet: "border-[rgba(129,140,248,0.3)] bg-[rgba(129,140,248,0.1)] text-[#C4B5FD]",
  amber: "border-[rgba(245,158,11,0.3)] bg-[rgba(245,158,11,0.1)] text-[#FDE68A]",
};

interface ProjectCardProps {
  project: EcosystemProject;
  index: number;
  highlighted?: boolean;
  copied: boolean;
  onCopy: () => void;
}

export function ProjectCard({
  project,
  index,
  highlighted = false,
  copied,
  onCopy,
}: ProjectCardProps) {
  return (
    <motion.div
      id={`project-${project.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: EASE_ORBITAL }}
      className="scroll-mt-28"
    >
      <LiquidGlassCard
        aura={project.aura}
        className={`h-full ${
          highlighted ? "ring-1 ring-[var(--cyan)]/60" : ""
        }`}
      >
        <div className="flex h-full flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs ${AURA_BADGE[project.aura]}`}
                >
                  {project.categoryLabel}
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {project.version} · {project.license}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--emerald-bright)]">
                <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                {project.status}
              </span>
            </div>

            <div className="mt-5">
              <ProjectMicroDemo projectId={project.id} />
            </div>

            <div className="mt-5">
              <h3 className="text-2xl font-bold tracking-[-0.025em] text-[var(--text)]">
                {project.name}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[var(--muted-strong)]">
                {project.tagline}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {project.description}
              </p>

              {/* Explicit Open Core license clarification when applicable */}
              {project.licenseDetail && (
                <div className="mt-3.5 rounded-lg border border-[rgba(129,140,248,0.28)] bg-[rgba(129,140,248,0.07)] p-3 text-xs leading-relaxed text-[var(--muted-strong)]">
                  <div className="inline-flex items-center gap-1.5 font-mono text-indigo-200">
                    <Info size={12} />
                    <span>License Scope</span>
                  </div>
                  <p className="mt-1">
                    {project.licenseDetail}{" "}
                    <Link href="/terms#repository-license-matrix" className="text-[var(--cyan-bright)] underline">
                      Full matrix
                    </Link>
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[10px] border border-[var(--border-subtle)] bg-[#040812]/80 px-2.5 py-2 sm:px-3"
                >
                  <div className="truncate font-mono text-xs font-semibold text-[var(--text)] sm:text-sm">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 truncate text-[0.7rem] text-[var(--muted)] sm:text-xs">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--muted-strong)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[#040812] px-3 py-1.5 font-mono text-xs text-[var(--muted-strong)] transition-colors hover:border-[var(--border-cyan)] hover:text-[var(--text)]"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-[var(--emerald-bright)]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy clone</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-medium)] hover:bg-[var(--surface-hover)]"
              >
                <GitHubIcon size={13} />
                <span>GitHub</span>
              </a>
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 rounded-lg bg-[var(--text)] px-3.5 py-1.5 text-xs font-medium text-[#04060C] transition-colors hover:bg-white"
                >
                  <span>Try Live</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
          </div>
        </div>
      </LiquidGlassCard>
    </motion.div>
  );
}
