"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Search, Terminal, X } from "lucide-react";
import { BOXODE_PROJECTS } from "@/data/ecosystem";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const NAV_COMMANDS = [
  { id: "nav-projects", label: "Projects (Constellation)", hint: "/#projects", href: "/#projects" },
  { id: "nav-principles", label: "Principles & Architecture", hint: "/#principles", href: "/#principles" },
  { id: "nav-roadmap", label: "Public Roadmap (Mission Log)", hint: "/#roadmap", href: "/#roadmap" },
  { id: "nav-blog", label: "Blog & Engineering Log", hint: "/blog", href: "/blog" },
  { id: "nav-about", label: "About Boxode", hint: "/about", href: "/about" },
  { id: "nav-branding", label: "Branding & Press Kit", hint: "/branding", href: "/branding" },
  { id: "nav-contact", label: "Contribute & Collaborate", hint: "/contact", href: "/contact" },
  { id: "nav-privacy", label: "Privacy Policy", hint: "/privacy", href: "/privacy" },
  { id: "nav-terms", label: "Terms & Licensing", hint: "/terms", href: "/terms" },
  { id: "nav-security", label: "Security Policy", hint: "/security", href: "/security" },
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery("");
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BOXODE_PROJECTS;
    return BOXODE_PROJECTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  const filteredNav = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAV_COMMANDS;
    return NAV_COMMANDS.filter((n) => n.label.toLowerCase().includes(q));
  }, [query]);

  async function handleCopy(id: string, command: string) {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Boxode Command Palette"
      className="fixed inset-0 z-[var(--z-modal)] flex items-start justify-center bg-[#020409]/75 px-4 pt-[12vh] backdrop-blur-md"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-medium)] bg-[#070B14]/95 shadow-[0_32px_100px_-20px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search size={16} className="shrink-0 text-[var(--cyan)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Boxode projects, stack, or jump to section..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--muted)] transition-colors hover:border-[var(--border-medium)] hover:text-[var(--text)]"
          >
            <X size={14} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filteredProjects.length > 0 && (
            <div className="mb-3">
              <div className="px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                Open-Source Projects
              </div>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 transition-colors hover:bg-[var(--surface-hover)]"
                  >
                    <a
                      href={project.websiteUrl ?? project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="min-w-0 flex-1"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[var(--text)]">
                          {project.name}
                        </span>
                        <span className="font-mono text-[0.65rem] text-[var(--cyan-bright)]">
                          {project.version}
                        </span>
                      </div>
                      <p className="truncate text-xs text-[var(--muted)]">
                        {project.tagline}
                      </p>
                    </a>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(project.id, project.command)}
                        title="Copy clone command"
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--surface)] px-2 py-1 font-mono text-[0.65rem] text-[var(--muted-strong)] transition-colors hover:border-[var(--border-cyan)] hover:text-[var(--text)]"
                      >
                        {copiedId === project.id ? (
                          <>
                            <Check size={11} className="text-[var(--emerald-bright)]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} />
                            <span>Clone</span>
                          </>
                        )}
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        aria-label={`Open ${project.name} repository`}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredNav.length > 0 && (
            <div>
              <div className="px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                Navigation
              </div>
              <div className="space-y-0.5">
                {filteredNav.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--muted-strong)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Terminal size={13} className="text-[var(--muted)]" />
                      {item.label}
                    </span>
                    <span className="font-mono text-[0.68rem] text-[var(--muted)]">
                      {item.hint}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {filteredProjects.length === 0 && filteredNav.length === 0 && (
            <div className="px-4 py-8 text-center font-mono text-xs text-[var(--muted)]">
              No matching coordinates found for &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[#050811] px-4 py-2 font-mono text-[0.65rem] text-[var(--muted)]">
          <span>BOXODE // ORBITAL INDEX</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
