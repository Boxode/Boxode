"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BOXODE_PROJECTS, type ProjectCategory } from "@/data/ecosystem";
import { useClipboard } from "@/lib/use-clipboard";
import { ConstellationOrrery } from "./orrery/ConstellationOrrery";
import { ProjectCard } from "./ProjectCard";
import { IncubatorCard } from "./IncubatorCard";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ui-systems", label: "UI & Design Systems" },
  { id: "local-first", label: "Local-First & AI Apps" },
];

export function EcosystemSection() {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const { copiedKey, copy } = useClipboard();

  const visibleProjects =
    category === "all"
      ? BOXODE_PROJECTS
      : BOXODE_PROJECTS.filter((p) => p.category === category);

  return (
    <section id="ecosystem" className="relative z-[var(--z-content)] py-24 sm:py-32">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Constellation // 01"
            title="The Boxode"
            titleAccent="open-source ecosystem."
            description="Independent tools orbiting a single engineering standard. Inspect each satellite in real time or explore the full suite below."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[#060A14]/90 p-1.5 backdrop-blur-md"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-[#04060C]" : "text-[var(--muted-strong)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ecosystem-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[var(--text)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: EASE_ORBITAL }}
          className="mt-10"
        >
          <ConstellationOrrery />
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              copied={copiedKey === project.id}
              onCopy={() => copy(project.command, project.id)}
            />
          ))}
          {category === "all" && <IncubatorCard />}
        </div>
      </div>
    </section>
  );
}
