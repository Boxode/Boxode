"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bug,
  Check,
  Copy,
  GitPullRequest,
  HeartHandshake,
  MessageSquareCode,
  ShieldAlert,
} from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useClipboard } from "@/lib/use-clipboard";
import {
  CONTRIBUTE_WORKFLOW,
  PR_CHECKLIST,
  REPO_MATRIX,
} from "@/data/contribute";

const CHANNELS = [
  {
    icon: GitPullRequest,
    label: "CODE & RFCs",
    title: "Contribute on GitHub",
    description:
      "Submit pull requests, propose new primitives, or open architectural RFCs across DuneUI, DuneUI Icons, ClearCut Studio, and Looma One.",
    action: "Open Boxode Org",
    href: "https://github.com/Boxode",
    aura: "cyan" as const,
  },
  {
    icon: Bug,
    label: "ISSUES & TRIAGE",
    title: "Report a Bug",
    description:
      "Found a broken layout, WASM memory edge case, or TypeScript regression? File a reproducible issue directly in the project's repository.",
    action: "Browse Issues",
    href: "https://github.com/FabianHermar",
    aura: "amber" as const,
  },
  {
    icon: HeartHandshake,
    label: "SPONSORSHIP",
    title: "Back Independent OSS",
    description:
      "Sponsor ongoing open-source maintenance, fund a roadmap milestone, or explore developer-tooling partnerships directly with the founder.",
    action: "Connect with Founder",
    href: "https://github.com/FabianHermar",
    aura: "emerald" as const,
  },
  {
    icon: MessageSquareCode,
    label: "DISPATCH",
    title: "Follow @BoxodeHQ",
    description:
      "Follow release announcements, design-system drops, and behind-the-scenes engineering logs as we build Boxode in public.",
    action: "Follow on X",
    href: "https://x.com/BoxodeHQ",
    aura: "violet" as const,
  },
];

export function ContributeHub() {
  const { copiedKey, copy } = useClipboard();

  return (
    <div className="space-y-16">
      {/* Contribution Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-medium)] bg-[#060B16]/90 px-5 py-3.5 font-mono text-[0.7rem] text-[var(--muted-strong)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[var(--emerald-bright)]">
            <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
            ACCEPTING PRs &amp; RFCs
          </span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:inline-block" />
          <span>MIT &amp; OPEN CORE · INBOUND = OUTBOUND</span>
        </div>
        <Link href="/security" className="text-[var(--cyan-bright)] hover:underline">
          Security Disclosure →
        </Link>
      </div>

      {/* 01 Direct Collaboration Channels */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
            01 // CHANNELS
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            How to Reach Mission Control
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <LiquidGlassCard key={channel.title} aura={channel.aura}>
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-medium)] bg-[var(--surface)] text-[var(--cyan-bright)]">
                        <Icon size={18} />
                      </span>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                        {channel.label}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[var(--text)]">
                      {channel.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted-strong)]">
                      {channel.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:text-[var(--cyan-bright)]"
                    >
                      <span>{channel.action}</span>
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </LiquidGlassCard>
            );
          })}
        </div>
      </section>

      {/* 02 Contributor Workflow */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
            02 // WORKFLOW
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Your First Pull Request in 4 Steps
          </h2>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            Every Boxode repository shares the same clean pnpm workflow so moving between projects
            feels effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CONTRIBUTE_WORKFLOW.map((item) => (
            <LiquidGlassCard key={item.step} aura="cyan">
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--cyan-bright)]">
                      STEP {item.step}
                    </span>
                    <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-strong)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[#040813] px-3.5 py-2.5 font-mono text-xs">
                  <div className="min-w-0 truncate text-[var(--text)]">
                    <span className="mr-2 text-[var(--cyan)]">$</span>
                    <span>{item.command}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(item.command, item.step)}
                    aria-label={`Copy step ${item.step} command`}
                    className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[0.65rem] text-[var(--muted-strong)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                  >
                    {copiedKey === item.step ? (
                      <>
                        <Check size={11} className="text-[var(--emerald-bright)]" />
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
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </section>

      {/* 03 Repository Contribution Matrix */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
            03 // REPOSITORY INDEX
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Where to Contribute Right Now
          </h2>
        </div>

        <div className="overflow-x-auto rounded-[16px] border border-[var(--border-medium)] bg-[#040812]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[#070E1E] font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--cyan-bright)]">
                <th className="px-5 py-3.5 font-medium">Project</th>
                <th className="px-5 py-3.5 font-medium">Core Stack</th>
                <th className="px-5 py-3.5 font-medium">High-Impact Contributions</th>
                <th className="px-5 py-3.5 font-medium">Links</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {REPO_MATRIX.map((row) => (
                <tr key={row.name} className="hover:bg-[var(--surface)]">
                  <td className="px-5 py-4 font-mono font-semibold text-[var(--text)]">
                    {row.name}
                  </td>
                  <td className="px-5 py-4 font-mono text-[0.68rem] text-[var(--cyan-bright)]">
                    {row.stack}
                  </td>
                  <td className="px-5 py-4 leading-relaxed text-[var(--muted-strong)]">
                    {row.goodFirst}
                  </td>
                  <td className="px-5 py-4 font-mono">
                    <div className="flex items-center gap-3">
                      <a
                        href={row.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--cyan-bright)]"
                      >
                        <GitHubIcon size={12} />
                        <span>Repo</span>
                      </a>
                      <a
                        href={row.issuesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--muted-strong)] hover:text-[var(--cyan-bright)]"
                      >
                        <span>Issues</span>
                        <ArrowUpRight size={11} />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 04 Review & Quality Checklist + Security Callout */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-5">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--cyan-bright)]">
              04 // QUALITY BAR
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)]">
              Pull Request &amp; Bug Report Checklist
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {PR_CHECKLIST.map((item) => (
              <div
                key={item.lead}
                className="rounded-[14px] border border-[var(--border-subtle)] bg-[#060B16]/85 p-5"
              >
                <h3 className="font-display text-sm font-bold text-[var(--text)]">{item.lead}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-strong)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 lg:pt-12">
          <div className="flex h-full flex-col justify-between rounded-[18px] border border-[rgba(245,158,11,0.3)] bg-[rgba(245,158,11,0.06)] p-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[#FDE68A]">
                <ShieldAlert size={14} />
                <span>SECURITY REPORTS</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-[var(--text)]">
                Found a vulnerability?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted-strong)]">
                Please never open a public GitHub issue for security bugs. Report vulnerabilities
                privately via GitHub Security Advisories following our response SLAs.
              </p>
            </div>
            <Link
              href="/security"
              className="mt-6 inline-flex items-center justify-between rounded-lg border border-[rgba(245,158,11,0.35)] bg-[#0A0904]/70 px-4 py-2.5 font-mono text-xs text-[#FDE68A] transition-colors hover:bg-[rgba(245,158,11,0.14)]"
            >
              <span>Read Security Policy</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
