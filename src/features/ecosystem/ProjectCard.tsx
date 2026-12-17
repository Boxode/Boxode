"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Info } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { ProjectMicroDemo } from "./demos/ProjectMicroDemo";
import type { EcosystemProject, ProjectAura } from "@/data/ecosystem";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AURA_TEXT: Record<ProjectAura, string> = {
  flare: "text-[#ff5a1f]",
  ion: "text-[#b8f23b]",
  nebula: "text-[#c86bff]",
  solar: "text-[#ffc93c]",
};

interface ProjectCardProps {
  project: EcosystemProject;
  index: number;
  highlighted?: boolean;
  copied: boolean;
  onCopy: () => void;
}

/**
 * A full-width "spec sheet": identity and numbers on the left, a live demo on the right.
 */
export function ProjectCard({
  project,
  index,
  highlighted = false,
  copied,
  onCopy,
}: ProjectCardProps) {
  return (
    <motion.article
      id={`project-${project.id}`}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: EASE_ORBITAL }}
      className={`relative scroll-mt-28 border-t py-10 transition-colors sm:py-14 ${
        highlighted ? "border-[var(--flare)]" : "border-[var(--border-medium)]"
      }`}
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-6">
          <div className="flex items-start justify-between gap-4">
            <span
              className={`font-display text-6xl leading-[0.8] font-black sm:text-7xl ${AURA_TEXT[project.aura]}`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="text-right font-mono text-[0.7rem] leading-relaxed uppercase tracking-[0.14em] text-[var(--muted)]">
              <div>{project.categoryLabel}</div>
              <div>
                {project.version} · {project.license}
              </div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-[var(--ion-bright)]">
                <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--ion)]" />
                {project.status}
              </div>
            </div>
          </div>

          <h3 className="mt-8 text-[2.7rem] leading-[0.86] font-black text-[var(--text)] sm:text-[3.8rem]">
            {project.name}
          </h3>
          <p className="mt-4 text-base font-medium text-[var(--text)]">{project.tagline}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
            {project.description}
          </p>

          {project.licenseDetail && (
            <div className="mt-4 max-w-xl border-l-2 border-[var(--nebula)] bg-[rgba(200,107,255,0.06)] p-3 text-xs leading-relaxed text-[var(--muted-strong)]">
              <div className="inline-flex items-center gap-1.5 font-mono text-[var(--nebula-bright)]">
                <Info size={12} />
                <span>License scope</span>
              </div>
              <p className="mt-1">
                {project.licenseDetail}{" "}
                <Link
                  href="/terms#repository-license-matrix"
                  className="text-[var(--flare-bright)] underline"
                >
                  Full matrix
                </Link>
              </p>
            </div>
          )}

          <dl className="mt-7 grid grid-cols-3 border-y border-[var(--border-subtle)]">
            {project.metrics.map((metric, i) => (
              <div
                key={metric.label}
                className={`py-4 ${i > 0 ? "border-l border-[var(--border-subtle)] pl-4" : ""}`}
              >
                <dd className="font-display text-3xl leading-none font-extrabold text-[var(--text)] sm:text-4xl">
                  {metric.value}
                </dd>
                <dt className="mt-1.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>

          <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--muted)]">
            {project.stack.join("  /  ")}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-8">
            {project.websiteUrl && (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--flare)] px-4 text-xs font-semibold text-[#060608] transition-colors hover:bg-[var(--flare-bright)]"
              >
                <span>Try live</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-bright)] px-4 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--flare)]"
            >
              <GitHubIcon size={13} />
              <span>GitHub</span>
            </a>
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex h-10 items-center gap-2 px-3 font-mono text-xs text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-[var(--ion-bright)]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>git clone</span>
                </>
              )}
            </button>
          </div>
        </div>

        <figure className="flex flex-col lg:col-span-6">
          <div className="flex-1">
            <ProjectMicroDemo projectId={project.id} />
          </div>
          <figcaption className="mt-3 flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
            <span>Fig. {String(index + 1).padStart(2, "0")} — interactive, runs in your browser</span>
            <span>{project.name}</span>
          </figcaption>
        </figure>
      </div>
    </motion.article>
  );
}
