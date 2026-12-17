"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { CommandPalette } from "./CommandPalette";

const NAV_LINKS = [
  { label: "Projects", href: "/#projects", code: "01" },
  { label: "Principles", href: "/#principles", code: "02" },
  { label: "Roadmap", href: "/#roadmap", code: "03" },
  { label: "Blog", href: "/blog", code: "04" },
  { label: "About", href: "/about", code: "05" },
];

/** Live UTC mission clock; rendered after mount to avoid hydration mismatch. */
function MissionClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(new Date().toISOString().slice(11, 19));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="hidden items-center gap-2 font-mono text-[0.68rem] tracking-[0.12em] text-[var(--muted)] xl:inline-flex">
      <span aria-hidden="true" className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--ion)]" />
      <span>UTC</span>
      <span className="min-w-[4.6rem] text-[var(--muted-strong)] tabular-nums">{time ?? "--:--:--"}</span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[var(--z-navbar)] border-b transition-colors duration-300 ${
          scrolled || mobileOpen
            ? "border-[var(--border-medium)] bg-[#060608]/88 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[var(--nav-height)] max-w-[var(--container-max)] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
            aria-label="Boxode Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/svg/WLWT.svg" alt="Boxode" width={106} height={24} className="h-6 w-auto" />
          </Link>

          {/* Desktop Navigation: numbered sector index */}
          <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex items-baseline gap-1.5 px-4 py-2 text-sm text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
              >
                <span className="font-mono text-[0.6rem] text-[var(--muted)] transition-colors group-hover:text-[var(--flare)]">
                  {item.code}
                </span>
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-[var(--flare)] transition-transform duration-300 ease-[var(--ease-orbital)] group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <MissionClock />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="hidden h-9 items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--muted-strong)] transition-colors hover:border-[var(--border-bright)] hover:text-[var(--text)] md:inline-flex"
            >
              <Search size={13} className="text-[var(--muted)]" />
              <span>Index</span>
              <kbd className="rounded-[2px] border border-[var(--border-subtle)] bg-[#060608] px-1.5 py-0.5 font-mono text-[0.62rem] text-[var(--muted)]">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/Boxode"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-9 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--flare)] px-3.5 text-xs font-semibold text-[#060608] transition-all hover:bg-[var(--flare-bright)] hover:shadow-[0_0_28px_-4px_rgba(255,90,31,0.7)]"
            >
              <GitHubIcon size={14} />
              <span>GitHub</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-subtle)] text-[var(--text)] lg:hidden"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--border-subtle)] px-4 pt-3 pb-5 lg:hidden">
            <nav className="mx-auto flex max-w-[var(--container-max)] flex-col">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-3 border-b border-[var(--border-subtle)] py-3.5 font-display text-2xl font-semibold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--flare-bright)]"
                >
                  <span className="font-mono text-xs text-[var(--flare)]">{item.code}</span>
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPaletteOpen(true);
                }}
                className="mt-4 flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2.5 font-mono text-xs text-[var(--muted-strong)]"
              >
                <span className="flex items-center gap-2">
                  <Search size={13} />
                  Search Orbital Index
                </span>
                <span>⌘K</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
