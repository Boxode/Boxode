"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Terminal } from "lucide-react";
import { BOXODE_PROJECTS, type EcosystemProject } from "@/data/ecosystem";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { ProjectMicroDemo } from "@/features/ecosystem/demos/ProjectMicroDemo";
import { useClipboard } from "@/lib/use-clipboard";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HeroMissionConsoleProps {
  activeProject: EcosystemProject;
  onSelectProject: (id: string) => void;
}

export function HeroMissionConsole({
  activeProject,
  onSelectProject,
}: HeroMissionConsoleProps) {
  const [visibleLines, setVisibleLines] = useState(activeProject.terminalOutput.length);
  const { copiedKey, copy } = useClipboard();

  useEffect(() => {
    setVisibleLines(1);
    const timers: number[] = [];
    for (let i = 2; i <= activeProject.terminalOutput.length; i++) {
      timers.push(window.setTimeout(() => setVisibleLines(i), (i - 1) * 140));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [activeProject]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.45, ease: EASE_ORBITAL }}
      className="mx-auto mt-14 max-w-5xl"
    >
      <div className="liquid-glass overflow-hidden rounded-[var(--radius-lg)] border-[var(--border-medium)] shadow-[0_40px_120px_-28px_rgba(0,0,0,0.96)]">
        <div className="relative h-px w-full overflow-hidden bg-white/10">
          <div className="animate-telemetry-scan h-full w-1/3 bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent" />
        </div>

        {/* Console Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#060A15]/95 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#818CF8]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/40" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--muted-strong)]">
              <Terminal size={12} className="text-[var(--cyan)]" />
              boxode://mission-console
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[0.64rem] text-[var(--muted)]">
            <span className="hidden rounded border border-[var(--border-subtle)] bg-[var(--surface)] px-2 py-0.5 text-[var(--muted-strong)] sm:inline-block">
              TESSERACT SYNC: LIVE
            </span>
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface)] px-2 py-0.5 text-[var(--cyan-bright)]">
              {activeProject.license}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] px-2 py-0.5 text-[var(--emerald-bright)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
              {activeProject.status}
            </span>
          </div>
        </div>

        {/* Project Selector Tabs */}
        <div
          role="tablist"
          aria-label="Inspect Boxode open-source projects"
          className="flex items-center gap-1.5 overflow-x-auto border-b border-[var(--border-subtle)] bg-[#050812]/90 px-3 py-2.5"
        >
          {BOXODE_PROJECTS.map((project, idx) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectProject(project.id)}
                className={`relative shrink-0 rounded-[8px] px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? "text-[var(--text)]"
                    : "text-[var(--muted)] hover:text-[var(--muted-strong)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-console-active-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-[8px] border border-[var(--border-cyan)] bg-[rgba(56,189,248,0.14)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-[0.62rem] opacity-55">0{idx + 1}</span>
                  <span>{project.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Console Body */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-2 rounded-[9px] border border-[var(--border-subtle)] bg-[#03060E] px-3.5 py-2.5 font-mono text-xs">
                <div className="min-w-0 truncate text-[var(--text)]">
                  <span className="mr-2 text-[var(--cyan)]">$</span>
                  <span>{activeProject.command}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copy(activeProject.command, "cmd")}
                  aria-label={`Copy command for ${activeProject.name}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-[0.68rem] text-[var(--muted-strong)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                >
                  {copiedKey === "cmd" ? (
                    <>
                      <Check size={12} className="text-[var(--emerald-bright)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 min-h-[120px] space-y-2 font-mono text-xs leading-relaxed">
                {activeProject.terminalOutput.slice(0, visibleLines).map((line, idx) => (
                  <motion.p
                    key={`${activeProject.id}-${idx}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, ease: EASE_ORBITAL }}
                    className={
                      idx === 0
                        ? "text-[var(--emerald-bright)]"
                        : idx === activeProject.terminalOutput.length - 1
                          ? "pt-1 text-[var(--cyan-bright)]"
                          : "text-[var(--muted-strong)]"
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[var(--border-subtle)] pt-4">
              {activeProject.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[8px] border border-[var(--border-subtle)] bg-[#040814]/80 px-3 py-2"
                >
                  <div className="font-mono text-sm font-semibold text-[var(--text)]">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[0.64rem] text-[var(--muted)]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#050915]/75 p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                <span>{activeProject.categoryLabel}</span>
                <span className="text-[var(--cyan-bright)]">{activeProject.version}</span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-strong)]">
                {activeProject.tagline}
              </p>

              <div className="mt-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: EASE_ORBITAL }}
                  >
                    <ProjectMicroDemo projectId={activeProject.id} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border-medium)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--border-cyan)] hover:bg-[var(--surface-hover)]"
              >
                <GitHubIcon size={13} />
                <span>Repository</span>
              </a>
              {activeProject.websiteUrl && (
                <a
                  href={activeProject.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-[8px] border border-[var(--border-cyan)] bg-[var(--cyan)]/15 px-3 py-2 font-mono text-xs text-[var(--cyan-bright)] transition-colors hover:bg-[var(--cyan)]/25"
                >
                  <span>Live Site</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
