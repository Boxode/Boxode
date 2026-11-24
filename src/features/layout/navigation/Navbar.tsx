"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { CommandPalette } from "./CommandPalette";

const NAV_LINKS = [
  { label: "Ecosystem", href: "/#ecosystem" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Branding", href: "/branding" },
];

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
      <header className="fixed inset-x-0 top-0 z-[var(--z-navbar)] px-4 pt-3 sm:px-6">
        <div
          className={`mx-auto flex h-[58px] max-w-[var(--container-max)] items-center justify-between rounded-full border px-4 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border-[var(--border-medium)] bg-[#060912]/85 shadow-[0_16px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-[var(--border-subtle)] bg-[#060912]/50 backdrop-blur-md"
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-90"
            aria-label="Boxode Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/svg/WLWT.svg"
              alt="Boxode"
              width={106}
              height={24}
              className="h-6 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-sm text-[var(--muted-strong)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="hidden h-9 items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--muted-strong)] transition-colors hover:border-[var(--border-medium)] hover:text-[var(--text)] md:inline-flex"
            >
              <Search size={13} className="text-[var(--muted)]" />
              <span>Index</span>
              <kbd className="rounded border border-[var(--border-subtle)] bg-[#04060C] px-1.5 py-0.5 font-mono text-[0.62rem] text-[var(--muted)]">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/Boxode"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-medium)] bg-[var(--text)] px-3.5 text-xs font-medium text-[#04060C] transition-all hover:bg-[#ffffff] hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.55)]"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text)] lg:hidden"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mx-auto mt-2 max-w-[var(--container-max)] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-medium)] bg-[#060A14]/95 p-4 backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-[var(--muted-strong)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPaletteOpen(true);
                }}
                className="mt-2 flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2.5 font-mono text-xs text-[var(--muted-strong)]"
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
