"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bug,
  Calendar,
  Check,
  Clock,
  Copy,
  Info,
  Lightbulb,
  ShieldAlert,
  User,
} from "lucide-react";
import type { BlogCallout, BlogPost } from "@/data/blog";
import { InstrumentPanel } from "@/components/ui/InstrumentPanel";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useClipboard } from "@/lib/use-clipboard";

const CALLOUT_STYLES: Record<
  BlogCallout["variant"],
  { border: string; bg: string; label: string; icon: typeof Info }
> = {
  note: {
    border: "border-[rgba(255,90,31,0.3)]",
    bg: "bg-[rgba(255,90,31,0.07)]",
    label: "text-[#ff8a5b]",
    icon: Info,
  },
  tip: {
    border: "border-[rgba(184,242,59,0.3)]",
    bg: "bg-[rgba(184,242,59,0.07)]",
    label: "text-[#d6ff7a]",
    icon: Lightbulb,
  },
  security: {
    border: "border-[rgba(255,201,60,0.32)]",
    bg: "bg-[rgba(255,201,60,0.07)]",
    label: "text-[#ffe9a3]",
    icon: ShieldAlert,
  },
};

interface BlogArticleViewProps {
  post: BlogPost;
  related: BlogPost[];
}

export function BlogArticleView({ post, related }: BlogArticleViewProps) {
  const { copiedKey, copy } = useClipboard();

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      {/* Main Editorial Column */}
      <article className="lg:col-span-8">
        {/* Author & Reading Meta Strip */}
        <div className="mb-8 flex flex-wrap items-center gap-4 border-y border-[var(--border-subtle)] py-4 font-mono text-xs text-[var(--muted)]">
          <span className="inline-flex items-center gap-1.5 text-[var(--text)]">
            <User size={13} className="text-[var(--flare)]" />
            {post.author.name} · {post.author.role}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={13} />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} />
            {post.readTime}
          </span>
        </div>

        {/* Key Takeaways / TL;DR Box */}
        <div className="mb-10 rounded-[16px] border border-[rgba(255,138,91,0.22)] bg-[#0d0b10]/80 p-6">
          <div className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
            KEY TAKEAWAYS // TL;DR
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--muted-strong)]">
            {post.tldr.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--flare)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Sections */}
        <div className="space-y-12">
          {post.sections.map((section) => {
            const calloutStyle = section.callout
              ? CALLOUT_STYLES[section.callout.variant]
              : null;
            const CalloutIcon = calloutStyle?.icon;

            return (
              <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-[0.01em] text-[var(--text)] sm:text-[1.75rem]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-[1.78] text-[var(--muted-strong)] sm:text-[1.05rem]"
                  >
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-3 pt-1">
                    {section.bullets.map((item) => (
                      <li
                        key={item.lead}
                        className="rounded-[12px] border border-[var(--border-subtle)] bg-[#0b0a0e]/75 p-4 text-sm leading-relaxed"
                      >
                        <strong className="font-display text-[var(--text)]">
                          {item.lead}:{" "}
                        </strong>
                        <span className="text-[var(--muted-strong)]">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.code && (
                  <div className="overflow-hidden rounded-[12px] border border-[var(--border-medium)] bg-[#09080b]">
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#121011] px-4 py-2 font-mono text-[0.66rem] text-[var(--muted)]">
                      <span>{section.codeTitle ?? "code"}</span>
                      <button
                        type="button"
                        onClick={() => copy(section.code!, section.id)}
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[var(--muted-strong)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                      >
                        {copiedKey === section.id ? (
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
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--flare-bright)]">
                      <code>{section.code}</code>
                    </pre>
                  </div>
                )}

                {section.callout && calloutStyle && CalloutIcon && (
                  <div
                    className={`rounded-[14px] border p-5 ${calloutStyle.border} ${calloutStyle.bg}`}
                  >
                    <div
                      className={`inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] ${calloutStyle.label}`}
                    >
                      <CalloutIcon size={14} />
                      <span>{section.callout.title}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text)]/90">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Dedicated Bug Reporting & Feedback Footer Card */}
        <div className="mt-14">
          <InstrumentPanel aura={post.aura}>
            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--flare-bright)]">
                <Bug size={13} />
                <span>FOUND AN ISSUE OR WANT TO CONTRIBUTE?</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[var(--text)]">
                Help improve this project in the open
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-strong)]">
                Spotted a bug, broken snippet, or accessibility edge case? Open a detailed issue on
                GitHub with reproduction steps, OS/browser info, and expected behavior. For
                security-sensitive findings, please report privately via our{" "}
                <Link href="/security" className="text-[var(--flare-bright)] underline">
                  Security Policy
                </Link>
                .
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={post.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--text)] px-5 text-xs font-medium text-[#060608] transition-colors hover:bg-white"
                >
                  <GitHubIcon size={14} />
                  <span>Report an Issue on GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={post.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-medium)] bg-[var(--surface)] px-5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-flare)]"
                >
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          </InstrumentPanel>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-[var(--border-subtle)] pt-12">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Continue Reading
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`}>
                  <InstrumentPanel aura={item.aura} className="h-full">
                    <div className="p-5">
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--flare-bright)]">
                        {item.category} · {item.readTime}
                      </span>
                      <h4 className="mt-2 font-display text-lg font-bold text-[var(--text)] group-hover:text-[var(--flare-bright)]">
                        {item.title}
                      </h4>
                    </div>
                  </InstrumentPanel>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Sticky Table of Contents Sidebar */}
      <aside className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-28 space-y-6">
          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[#0b0a0e]/85 p-5 backdrop-blur-md">
            <div className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              ON THIS PAGE
            </div>
            <nav aria-label="Table of contents" className="mt-4 flex flex-col gap-2.5">
              {post.sections.map((section, idx) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-start gap-2.5 text-xs leading-snug text-[var(--muted-strong)] transition-colors hover:text-[var(--flare-bright)]"
                >
                  <span className="font-mono text-[0.64rem] text-[var(--muted)]">
                    0{idx + 1}
                  </span>
                  <span>{section.heading}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[#0b0a0e]/85 p-5">
            <div className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              PROJECT LINKS
            </div>
            <div className="mt-4 flex flex-col gap-2.5 font-mono text-xs">
              <a
                href={post.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[var(--text)] transition-colors hover:border-[var(--border-flare)]"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={post.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[var(--muted-strong)] transition-colors hover:border-[var(--border-flare)] hover:text-[var(--text)]"
              >
                <span>Report a Bug</span>
                <Bug size={13} />
              </a>
              {post.liveUrl && (
                <a
                  href={post.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-[var(--border-flare)] bg-[rgba(255,90,31,0.12)] px-3.5 py-2 text-[var(--flare-bright)] transition-colors hover:bg-[rgba(255,90,31,0.2)]"
                >
                  <span>Open Live Site</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
