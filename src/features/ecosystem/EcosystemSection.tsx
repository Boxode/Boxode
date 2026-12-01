"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BOXODE_PROJECTS, type ProjectCategory } from "@/data/ecosystem";
import { useClipboard } from "@/lib/use-clipboard";
import { ConstellationOrrery } from "./orrery/ConstellationOrrery";
import { ProjectCard } from "./ProjectCard";

const EASE_ORBITAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects (4)" },
  { id: "ui-systems", label: "UI & Design Systems" },
  { id: "local-first", label: "Local-First & AI Apps" },
];

export function EcosystemSection() {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(BOXODE_PROJECTS[0].id);
  const { copiedKey, copy } = useClipboard();

  const visibleProjects =
    category === "all"
      ? BOXODE_PROJECTS
      : BOXODE_PROJECTS.filter((p) => p.category === category);

  function handleOrrerySelect(id: string) {
    setSelectedId(id);
    if (category !== "all") setCategory("all");
  }

  return (
    <section id="projects" className="relative z-[var(--z-content)] py-20 sm:py-28">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="01 // Constellation"
            title="Shipped"
            titleAccent="open-source tools."
            description="Four active tools you can test in the browser or clone today. Select any satellite in the orrery to highlight its interactive demo below."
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

        {/* Interactive Planetary Orrery synced with the project cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_ORBITAL }}
          className="mt-10"
        >
          <ConstellationOrrery
            selectedId={selectedId}
            onSelectProject={handleOrrerySelect}
          />
        </motion.div>

        {/* Symmetric 2x2 Grid of Shipped Products (Incubator CLI lives cleanly in Roadmap) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              highlighted={selectedId === project.id}
              copied={copiedKey === project.id}
              onCopy={() => copy(project.command, project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
