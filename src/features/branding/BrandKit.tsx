"use client";

import Link from "next/link";
import { Check, Copy, Download, FileText } from "lucide-react";
import { InstrumentPanel } from "@/components/ui/InstrumentPanel";
import { useClipboard } from "@/lib/use-clipboard";
import {
  COLOR_TOKENS,
  CSS_TOKEN_SNIPPET,
  LOGO_ASSETS,
  PRESS_BOILERPLATES,
  TYPOGRAPHY_SPECS,
} from "@/data/branding";
import { BrandDoDont } from "./BrandDoDont";

export function BrandKit() {
  const { copiedKey, copy } = useClipboard();

  return (
    <div className="space-y-16">
      {/* Identity Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-medium)] bg-[#0b0a0e]/90 px-5 py-3.5 font-mono text-[0.7rem] text-[var(--muted-strong)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[var(--flare-bright)]">
            <span className="orbital-beacon-flare h-1.5 w-1.5 rounded-full bg-[var(--flare)]" />
            IDENTITY SPEC // REV 3.0
          </span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:inline-block" />
          <span>4 VECTOR SVGs · 8 LIGHT TOKENS · 4 TYPEFACES</span>
        </div>
        <Link href="/terms" className="text-[var(--muted)] underline hover:text-[var(--text)]">
          Trademark Terms
        </Link>
      </div>

      {/* 01 Official Logos */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
            01 // VECTOR ASSETS
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Official Logos &amp; Marks
          </h2>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            Download clean vector SVGs directly. Built around Boxode&rsquo;s faceted isometric cube
            emblem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {LOGO_ASSETS.map((asset) => (
            <InstrumentPanel key={asset.filename} aura="flare">
              <div className="p-5 sm:p-6">
                <div
                  className={`relative flex h-48 items-center justify-center overflow-hidden rounded-[14px] border ${
                    asset.surface === "dark"
                      ? "border-[var(--border-subtle)] bg-[#0b090a]"
                      : "border-white/20 bg-[#efeae0]"
                  }`}
                >
                  {asset.surface === "dark" && (
                    <div aria-hidden="true" className="orbital-grid pointer-events-none absolute inset-0 opacity-40" />
                  )}
                  <img
                    src={asset.file}
                    alt={asset.name}
                    className="relative z-10 max-h-16 max-w-[210px] object-contain"
                  />
                  <span
                    className={`absolute bottom-2.5 left-3 font-mono text-[0.58rem] uppercase tracking-[0.12em] ${
                      asset.surface === "dark" ? "text-white/40" : "text-slate-600"
                    }`}
                  >
                    {asset.specs}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[var(--text)]">
                      {asset.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{asset.note}</p>
                  </div>
                  <a
                    href={asset.file}
                    download={asset.filename}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-flare)] bg-[rgba(255,90,31,0.12)] px-3 py-1.5 font-mono text-xs text-[var(--flare-bright)] transition-colors hover:bg-[rgba(255,90,31,0.22)]"
                  >
                    <Download size={13} />
                    <span>SVG</span>
                  </a>
                </div>
              </div>
            </InstrumentPanel>
          ))}
        </div>
      </section>

      {/* 02 Cosmic Color Spectrum */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
            02 // COLOR SYSTEM
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Cosmic Light Spectrum
          </h2>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            Colors behave as emitted light over a deep orbital void (`#060608`). Click any swatch to
            copy its hex value.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLOR_TOKENS.map((c) => {
            const isCopied = copiedKey === c.hex;
            return (
              <button
                key={c.hex}
                type="button"
                onClick={() => copy(c.hex, c.hex)}
                className="group overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[#0b0a0e] text-left transition-colors hover:border-[var(--border-flare)]"
              >
                <div
                  className="relative h-20 w-full border-b border-white/10"
                  style={{ backgroundColor: c.hex }}
                >
                  <span className="absolute right-2 top-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[0.55rem] text-white/90 backdrop-blur-sm">
                    {c.contrast}
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="text-xs font-semibold text-[var(--text)]">{c.name}</div>
                  <div className="mt-1 flex items-center justify-between font-mono text-[0.68rem] text-[var(--muted-strong)]">
                    <span>{c.hex}</span>
                    {isCopied ? (
                      <Check size={12} className="text-[var(--ion-bright)]" />
                    ) : (
                      <Copy size={11} className="opacity-50 group-hover:opacity-100" />
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-[0.58rem] text-[var(--muted)]">
                    <span>{c.role}</span>
                    <span className="text-[var(--flare-bright)]">{c.token}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Ready-to-copy CSS Tokens */}
        <div className="mt-6 overflow-hidden rounded-[14px] border border-[var(--border-medium)] bg-[#09080b]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#100e13] px-4 py-2.5 font-mono text-[0.66rem] text-[var(--muted)]">
            <span>boxode-tokens.css — CSS Custom Properties</span>
            <button
              type="button"
              onClick={() => copy(CSS_TOKEN_SNIPPET, "css-tokens")}
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[var(--muted-strong)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
            >
              {copiedKey === "css-tokens" ? (
                <>
                  <Check size={11} className="text-[var(--ion-bright)]" />
                  <span>Copied CSS</span>
                </>
              ) : (
                <>
                  <Copy size={11} />
                  <span>Copy CSS</span>
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--flare-bright)]">
            <code>{CSS_TOKEN_SNIPPET}</code>
          </pre>
        </div>
      </section>

      {/* 03 Typography System */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
            03 // TYPOGRAPHY
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Typeface Pairing &amp; Scale
          </h2>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            Condensed launch-signage display (`Big Shoulders`) paired with `IBM Plex Sans`, an
            extended `Unbounded` wordmark, and `IBM Plex Mono` telemetry.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] rounded-[18px] border border-[var(--border-subtle)] bg-[#0b0a0e]/85">
          {TYPOGRAPHY_SPECS.map((t) => (
            <div
              key={t.family}
              className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <div className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--flare-bright)]">
                  {t.role}
                </div>
                <div className="mt-1 text-base font-semibold text-[var(--text)]">{t.family}</div>
                <div className="mt-0.5 font-mono text-[0.66rem] text-[var(--muted)]">
                  Weights: {t.weights}
                </div>
                <div className="font-mono text-[0.64rem] text-[var(--muted)]">
                  Tracking: {t.tracking}
                </div>
              </div>
              <div className="md:col-span-8">
                <p className={`${t.sampleClass} text-[var(--text)]`}>{t.sample}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 Do's & Don'ts */}
      <BrandDoDont />

      {/* 05 Official Press Boilerplate */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
            05 // PRESS &amp; MEDIA COPY
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Official Boilerplate
          </h2>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            Copy-ready descriptions for conference bios, articles, newsletters, and README credits.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PRESS_BOILERPLATES.map((bp) => (
            <InstrumentPanel key={bp.id} aura="neutral">
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[var(--flare-bright)]">
                      <FileText size={12} />
                      {bp.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(bp.text, bp.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[0.65rem] text-[var(--muted-strong)] transition-colors hover:border-[var(--border-flare)] hover:text-[var(--text)]"
                    >
                      {copiedKey === bp.id ? (
                        <>
                          <Check size={11} className="text-[var(--ion-bright)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={11} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--muted-strong)]">
                    {bp.text}
                  </p>
                </div>
              </div>
            </InstrumentPanel>
          ))}
        </div>
      </section>
    </div>
  );
}
