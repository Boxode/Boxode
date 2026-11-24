import Link from "next/link";
import { ArrowUpRight, FileCheck2, ShieldCheck } from "lucide-react";

export interface LegalBullet {
  lead: string;
  detail: string;
}

export interface LegalTable {
  headers: string[];
  rows: string[][];
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: LegalBullet[];
  table?: LegalTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface LegalHighlight {
  label: string;
  value: string;
  detail: string;
}

interface LegalLedgerProps {
  version: string;
  lastUpdated: string;
  scope: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
  activeSlug: "privacy" | "terms" | "security";
}

const RELATED_DOCS = [
  { slug: "privacy", label: "Privacy Policy", href: "/privacy" },
  { slug: "terms", label: "Terms & Licensing", href: "/terms" },
  { slug: "security", label: "Security Policy", href: "/security" },
] as const;

export function LegalLedger({
  version,
  lastUpdated,
  scope,
  highlights,
  sections,
  activeSlug,
}: LegalLedgerProps) {
  return (
    <div className="space-y-10">
      {/* Document Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-medium)] bg-[#060B16]/90 px-5 py-3.5 font-mono text-[0.7rem] text-[var(--muted-strong)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[var(--emerald-bright)]">
            <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
            ACTIVE POLICY
          </span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:inline-block" />
          <span>SCOPE: {scope}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface)] px-2 py-0.5 text-[var(--muted)]">
            REV {version}
          </span>
          <span className="text-[var(--cyan-bright)]">UPDATED {lastUpdated}</span>
        </div>
      </div>

      {/* At-a-Glance Trust Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {highlights.map((h) => (
          <div
            key={h.label}
            className="rounded-[14px] border border-[var(--border-subtle)] bg-[#060C18]/85 p-5"
          >
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              {h.label}
            </div>
            <div className="mt-2 font-display text-xl font-bold text-[var(--text)]">
              {h.value}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-strong)]">
              {h.detail}
            </p>
          </div>
        ))}
      </div>

      {/* 12-Column Editorial Layout with Sticky Document Index */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 py-9 first:pt-8"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-semibold text-[var(--cyan-bright)]">
                    {section.number}
                  </span>
                  <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--text)]">
                    {section.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-[1.8] text-[var(--muted-strong)] sm:text-[0.98rem]"
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {section.bullets.map((b) => (
                        <li
                          key={b.lead}
                          className="rounded-[11px] border border-[var(--border-subtle)] bg-[#050A14]/85 p-4 text-sm leading-relaxed"
                        >
                          <strong className="font-display text-[var(--text)]">
                            {b.lead}:{" "}
                          </strong>
                          <span className="text-[var(--muted-strong)]">{b.detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-[12px] border border-[var(--border-medium)] bg-[#040812]">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-subtle)] bg-[#070E1E] font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--cyan-bright)]">
                            {section.table.headers.map((head) => (
                              <th key={head} className="px-4 py-3 font-medium">
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[var(--surface)]">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 leading-relaxed ${
                                    cIdx === 0
                                      ? "font-mono font-medium text-[var(--text)]"
                                      : "text-[var(--muted-strong)]"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.callout && (
                    <div className="rounded-[12px] border border-[rgba(56,189,248,0.28)] bg-[rgba(56,189,248,0.06)] p-4">
                      <div className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--cyan-bright)]">
                        <ShieldCheck size={14} />
                        <span>{section.callout.title}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]/90">
                        {section.callout.body}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Sticky Sidebar: Document Index & Cross-Links */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[#060B16]/85 p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                <FileCheck2 size={13} className="text-[var(--cyan)]" />
                <span>DOCUMENT INDEX</span>
              </div>
              <nav aria-label="Document clauses" className="mt-4 flex flex-col gap-2.5">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-start gap-2.5 text-xs leading-snug text-[var(--muted-strong)] transition-colors hover:text-[var(--cyan-bright)]"
                  >
                    <span className="font-mono text-[0.64rem] text-[var(--muted)]">
                      {section.number}
                    </span>
                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[#060B16]/85 p-5">
              <div className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                TRUST &amp; GOVERNANCE
              </div>
              <div className="mt-4 flex flex-col gap-2 font-mono text-xs">
                {RELATED_DOCS.map((doc) => {
                  const isCurrent = doc.slug === activeSlug;
                  return (
                    <Link
                      key={doc.slug}
                      href={doc.href}
                      className={`inline-flex items-center justify-between rounded-lg border px-3.5 py-2 transition-colors ${
                        isCurrent
                          ? "border-[var(--border-cyan)] bg-[rgba(56,189,248,0.12)] text-[var(--cyan-bright)]"
                          : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--muted-strong)] hover:border-[var(--border-medium)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span>{doc.label}</span>
                      <ArrowUpRight size={12} />
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[var(--muted-strong)] transition-colors hover:border-[var(--border-medium)] hover:text-[var(--text)]"
                >
                  <span>Contact Maintainers</span>
                  <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
