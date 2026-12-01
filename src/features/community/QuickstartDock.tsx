"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { useClipboard } from "@/lib/use-clipboard";

const DOCK_COMMANDS = [
  {
    id: "clone",
    label: "Explore Repos",
    cmd: "gh repo list Boxode --limit 10",
    hint: "List all active open-source repositories under Boxode",
  },
  {
    id: "duneui",
    label: "Fork DuneUI",
    cmd: "gh repo fork FabianHermar/DuneUI --clone",
    hint: "Clone & contribute to 600+ Tailwind CSS v4 primitives",
  },
  {
    id: "clearcut",
    label: "Run ClearCut",
    cmd: "git clone https://github.com/FabianHermar/clearcut-studio.git",
    hint: "Boot the 100% local WASM image & BYOK AI studio",
  },
];

export function QuickstartDock() {
  const [activeId, setActiveId] = useState(DOCK_COMMANDS[0].id);
  const { copiedKey, copy } = useClipboard();

  const activeCmd = DOCK_COMMANDS.find((c) => c.id === activeId) ?? DOCK_COMMANDS[0];

  return (
    <div className="mt-8 overflow-hidden rounded-[14px] border border-[rgba(125,211,252,0.18)] bg-[#040813]/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[#060C1B] px-3.5 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {DOCK_COMMANDS.map((item) => {
            const active = item.id === activeCmd.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-md px-2.5 py-1 font-mono text-[0.66rem] transition-colors ${
                  active
                    ? "border border-[var(--border-cyan)] bg-[rgba(56,189,248,0.14)] text-[var(--text)]"
                    : "border border-transparent text-[var(--muted)] hover:text-[var(--muted-strong)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="hidden items-center gap-1.5 font-mono text-[0.62rem] text-[var(--muted)] sm:inline-flex">
          <Terminal size={11} className="text-[var(--cyan)]" />
          QUICKSTART
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3.5 font-mono text-xs">
        <div className="min-w-0 truncate text-[var(--text)]">
          <span className="mr-2 text-[var(--cyan)]">$</span>
          <span>{activeCmd.cmd}</span>
        </div>
        <button
          type="button"
          onClick={() => copy(activeCmd.cmd, "dock")}
          aria-label="Copy quickstart command"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 py-1 text-[0.68rem] text-[var(--muted-strong)] transition-colors hover:border-[var(--border-cyan)] hover:text-[var(--text)]"
        >
          {copiedKey === "dock" ? (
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

      <div className="border-t border-[var(--border-subtle)] bg-[#03060E] px-4 py-2 font-mono text-[0.64rem] text-[var(--muted)]">
        → {activeCmd.hint}
      </div>
    </div>
  );
}
