"use client";

import { useState } from "react";
import { Check, Code2, Copy, Eye, SlidersHorizontal } from "lucide-react";
import { useClipboard } from "@/lib/use-clipboard";

const DUNEUI_SNIPPET = `<button class="inline-flex items-center gap-2 rounded-full bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300">
  Deploy Primitive →
</button>`;

function DuneUiDemo() {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [clicks, setClicks] = useState(0);
  const { copiedKey, copy } = useClipboard();

  return (
    <div className="overflow-hidden rounded-[12px] border border-[rgba(56,189,248,0.24)] bg-[#040813]">
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 bg-[#070E1E] px-3 py-1.5 font-mono text-xs">
        <span className="text-sky-300">duneui.dev/button</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[0.68rem] ${
              tab === "preview" ? "bg-sky-400/20 text-sky-200" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Eye size={11} /> Preview
          </button>
          <button
            type="button"
            onClick={() => setTab("code")}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[0.68rem] ${
              tab === "code" ? "bg-sky-400/20 text-sky-200" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Code2 size={11} /> Code
          </button>
        </div>
      </div>

      <div className="flex h-32 items-center justify-center p-4">
        {tab === "preview" ? (
          <div className="flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={() => setClicks((c) => c + 1)}
              className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              <span>Deploy Primitive</span>
              <span aria-hidden="true">→</span>
            </button>
            <span className="font-mono text-xs text-slate-400">
              {clicks === 0 ? "Interactive Tailwind v4 primitive · 0 KB JS" : `Triggered ${clicks}× · Pure HTML + CSS`}
            </span>
          </div>
        ) : (
          <div className="relative h-full w-full">
            <pre className="h-full overflow-x-auto rounded bg-[#02050C] p-2.5 font-mono text-[0.68rem] leading-relaxed text-sky-200">
              <code>{DUNEUI_SNIPPET}</code>
            </pre>
            <button
              type="button"
              onClick={() => copy(DUNEUI_SNIPPET, "duneui-code")}
              aria-label="Copy DuneUI HTML snippet"
              className="absolute right-2 top-2 inline-flex items-center gap-1 rounded border border-white/15 bg-[#081224] px-2 py-0.5 font-mono text-[0.65rem] text-slate-200 hover:border-sky-400"
            >
              {copiedKey === "duneui-code" ? <Check size={11} className="text-emerald-300" /> : <Copy size={11} />}
              <span>{copiedKey === "duneui-code" ? "Copied" : "Copy"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const ICON_SET = [
  { name: "spark", d: "M12 3l2.4 5.2L20 10.6l-4.2 3.8 1 5.6L12 17.2 7.2 20l1-5.6L4 10.6l5.6-2.4z" },
  { name: "orbit", d: "M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M3 12h18" },
  { name: "cube", d: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z M12 12l8-4.5 M12 12v9 M12 12L4 7.5" },
  { name: "terminal", d: "M4 17l6-5-6-5 M12 19h8" },
  { name: "shield", d: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" },
  { name: "arrow-ur", d: "M7 17L17 7 M9 7h8v8" },
];

function DuneIconsDemo() {
  const [style, setStyle] = useState<"outline" | "duotone" | "two-tone">("duotone");
  const { copiedKey, copy } = useClipboard();

  function copyGlyph(name: string, d: string) {
    const svg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="${
      style === "outline" ? "none" : "rgba(245,158,11,0.22)"
    }" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" /></svg>`;
    copy(svg, name);
  }

  return (
    <div className="overflow-hidden rounded-[12px] border border-[rgba(245,158,11,0.26)] bg-[#07080F]">
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 bg-[#100E0A] px-3 py-1.5 font-mono text-xs">
        <span className="text-amber-200">
          {copiedKey ? `Copied <svg> (${copiedKey})` : "Click any glyph to copy SVG"}
        </span>
        <div className="flex items-center gap-1">
          {(["outline", "duotone", "two-tone"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              className={`rounded px-2 py-0.5 text-[0.65rem] capitalize ${
                style === s ? "bg-amber-400/20 text-amber-200" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid h-32 grid-cols-6 items-center gap-2 p-3.5">
        {ICON_SET.map((glyph) => (
          <button
            key={glyph.name}
            type="button"
            onClick={() => copyGlyph(glyph.name, glyph.d)}
            aria-label={`Copy ${glyph.name} ${style} SVG icon`}
            className="group flex aspect-square flex-col items-center justify-center rounded-lg border border-amber-400/20 bg-[#120F0A] transition-colors hover:border-amber-300 hover:bg-amber-400/10"
          >
            <svg
              viewBox="0 0 24 24"
              fill={style === "outline" ? "none" : style === "duotone" ? "rgba(245,158,11,0.22)" : "rgba(56,189,248,0.22)"}
              stroke={style === "two-tone" ? "#7DD3FC" : "#FDE68A"}
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d={glyph.d} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

function ClearCutDemo() {
  const [split, setSplit] = useState(52);

  return (
    <div className="overflow-hidden rounded-[12px] border border-[rgba(16,185,129,0.28)] bg-[#040B0B]">
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 bg-[#051211] px-3 py-1.5 font-mono text-xs">
        <span className="inline-flex items-center gap-1.5 text-emerald-300">
          <SlidersHorizontal size={11} />
          WASM Alpha Mask · Drag slider
        </span>
        <span className="text-slate-400">ccut.app</span>
      </div>

      <div className="relative h-32 w-full select-none overflow-hidden">
        {/* Right side: Transparent alpha checkerboard (background removed) */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundImage:
              "linear-gradient(45deg, #132a27 25%, #071110 25%), linear-gradient(-45deg, #132a27 25%, #071110 25%), linear-gradient(45deg, #071110 75%, #132a27 75%), linear-gradient(-45deg, #071110 75%, #132a27 75%)",
            backgroundSize: "16px 16px",
            backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
          }}
        >
          <div className="h-16 w-16 rounded-2xl border border-emerald-300/60 bg-gradient-to-br from-emerald-300 via-cyan-400 to-sky-700 shadow-[0_0_24px_rgba(16,185,129,0.45)]" />
        </div>

        {/* Left side: Original cluttered backdrop clipped by slider */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#1e3a5f_0%,#0f172a_65%,#020617_100%)]"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div className="h-16 w-16 rounded-2xl border border-white/25 bg-gradient-to-br from-emerald-300 via-cyan-400 to-sky-700" />
        </div>

        {/* Divider line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
          style={{ left: `${split}%` }}
        />

        {/* Labels */}
        <span className="pointer-events-none absolute left-2.5 top-2 rounded bg-black/65 px-2 py-0.5 font-mono text-[0.65rem] text-slate-200">
          Original
        </span>
        <span className="pointer-events-none absolute right-2.5 top-2 rounded bg-black/65 px-2 py-0.5 font-mono text-[0.65rem] text-emerald-300">
          Cutout (Alpha)
        </span>

        {/* Accessible native range slider overlay */}
        <input
          type="range"
          min={10}
          max={90}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare original image against ClearCut WASM alpha cutout"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}

function LoomaDemo() {
  const [mode, setMode] = useState<"docs" | "sheets" | "slides">("docs");

  return (
    <div className="overflow-hidden rounded-[12px] border border-[rgba(129,140,248,0.28)] bg-[#060714]">
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 bg-[#0B0D20] px-3 py-1.5 font-mono text-xs">
        <span className="text-indigo-200">Looma One · Offline Rust Core</span>
        <div className="flex items-center gap-1">
          {(["docs", "sheets", "slides"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded px-2 py-0.5 text-[0.65rem] capitalize ${
                mode === m ? "bg-indigo-400/25 text-indigo-100" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex h-32 flex-col justify-center p-4 font-mono text-xs">
        {mode === "docs" && (
          <div className="space-y-2 rounded-lg border border-white/10 bg-[#0A0E22] p-3">
            <div className="text-slate-100">Q4 Architecture RFC.looma</div>
            <div className="h-1.5 w-4/5 rounded bg-sky-400/35" />
            <div className="h-1.5 w-3/5 rounded bg-white/15" />
            <div className="text-[0.65rem] text-emerald-300">Saved locally · 0 ms network latency</div>
          </div>
        )}
        {mode === "sheets" && (
          <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/10 bg-[#0A0E22] p-2.5 text-[0.68rem]">
            <div className="rounded bg-white/5 px-2 py-1 text-slate-400">Metric</div>
            <div className="rounded bg-white/5 px-2 py-1 text-slate-400">Local</div>
            <div className="rounded bg-white/5 px-2 py-1 text-slate-400">Sync</div>
            <div className="px-2 py-1 text-slate-200">Cold Start</div>
            <div className="px-2 py-1 text-emerald-300">Native</div>
            <div className="px-2 py-1 text-indigo-300">Optional</div>
          </div>
        )}
        {mode === "slides" && (
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0A0E22] p-3">
            <div>
              <div className="text-slate-100">Deck · 12 Slides</div>
              <div className="mt-1 text-[0.65rem] text-slate-400">Linked to local Docs &amp; Sheets</div>
            </div>
            <span className="rounded border border-rose-400/30 bg-rose-400/15 px-2 py-1 text-[0.65rem] text-rose-200">
              60 FPS Canvas
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectMicroDemo({ projectId }: { projectId: string }) {
  if (projectId === "duneui") return <DuneUiDemo />;
  if (projectId === "duneui-icons") return <DuneIconsDemo />;
  if (projectId === "clearcut-studio") return <ClearCutDemo />;
  return <LoomaDemo />;
}
