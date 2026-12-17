"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Check, Copy, Search } from "lucide-react";
import { useClipboard } from "@/lib/use-clipboard";

/* -------------------------------------------------------------------------- */
/*  Shared window chrome                                                       */
/* -------------------------------------------------------------------------- */

function Chrome({
  title,
  right,
  children,
  accent,
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  accent: string;
}) {
  return (
    <div className="flex h-full min-h-[380px] flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-medium)] bg-[#09080b]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#100e13] px-3 py-2">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a3540]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a3540]" />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
          </span>
          <span className="font-mono text-xs text-[var(--muted-strong)]">{title}</span>
        </div>
        {right}
      </div>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

function Seg<T extends string>({
  value,
  options,
  onChange,
  accent = "var(--flare)",
}: {
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
  accent?: string;
}) {
  return (
    <div className="inline-flex border border-[var(--border-subtle)]">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className="px-2.5 py-1 font-mono text-[0.66rem] capitalize transition-colors"
          style={
            value === o
              ? { background: accent, color: "#060608" }
              : { color: "var(--muted-strong)" }
          }
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  DuneUI — a live component playground that re-themes itself                 */
/* -------------------------------------------------------------------------- */

const THEMES = [
  { id: "flare", hex: "#ff5a1f", tw: "orange-500" },
  { id: "ion", hex: "#b8f23b", tw: "lime-400" },
  { id: "nebula", hex: "#c86bff", tw: "purple-400" },
  { id: "solar", hex: "#ffc93c", tw: "amber-300" },
] as const;

const COMPONENTS = ["button", "pricing", "toggle"] as const;

function DuneUiDemo() {
  const [comp, setComp] = useState<(typeof COMPONENTS)[number]>("button");
  const [theme, setTheme] = useState<(typeof THEMES)[number]>(THEMES[0]);
  const [radius, setRadius] = useState(6);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [on, setOn] = useState(true);
  const { copiedKey, copy } = useClipboard();

  const code = useMemo(() => {
    if (comp === "button")
      return `<button class="rounded-[${radius}px] bg-${theme.tw} px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110">\n  Deploy primitive →\n</button>`;
    if (comp === "toggle")
      return `<button role="switch" aria-checked="${on}" class="h-6 w-11 rounded-[${radius * 4}px] ${on ? `bg-${theme.tw}` : "bg-white/15"}">\n  <span class="block h-5 w-5 rounded-full bg-white ${on ? "translate-x-5" : "translate-x-0.5"}"></span>\n</button>`;
    return `<article class="rounded-[${radius * 2}px] border border-white/10 p-5">\n  <h3 class="text-xs uppercase text-${theme.tw}">Pro</h3>\n  <p class="text-4xl font-bold">$0 <small>/forever</small></p>\n  <a class="rounded-[${radius}px] bg-${theme.tw} px-4 py-2 text-black">Copy markup</a>\n</article>`;
  }, [comp, theme, radius, on]);

  return (
    <Chrome
      title="duneui.dev / playground"
      accent={theme.hex}
      right={<Seg value={tab} options={["preview", "code"] as const} onChange={setTab} accent={theme.hex} />}
    >
      <div className="grid min-h-0 flex-1 grid-cols-[7.5rem_1fr]">
        <ul className="border-r border-[var(--border-subtle)] bg-[#0b090d] p-2 font-mono text-xs">
          {COMPONENTS.map((c) => (
            <li key={c}>
              <button
                type="button"
                onClick={() => setComp(c)}
                className="w-full px-2.5 py-2 text-left capitalize transition-colors hover:text-[var(--text)]"
                style={
                  comp === c
                    ? { color: theme.hex, background: "rgba(239,234,224,0.05)" }
                    : { color: "var(--muted)" }
                }
              >
                {c}
              </button>
            </li>
          ))}
          <li className="mt-4 px-2.5 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--muted)]">
            600+ more
          </li>
        </ul>

        <div className="flex min-h-0 flex-col">
          <div className="relative flex flex-1 items-center justify-center overflow-auto p-5">
            <div aria-hidden="true" className="orbital-grid pointer-events-none absolute inset-0 opacity-25" />
            {tab === "code" ? (
              <div className="relative z-10 w-full">
                <pre className="overflow-x-auto bg-[#070608] p-4 font-mono text-[0.7rem] leading-relaxed text-[var(--muted-strong)]">
                  <code>{code}</code>
                </pre>
                <button
                  type="button"
                  onClick={() => copy(code, "duneui-code")}
                  className="absolute top-2 right-2 inline-flex items-center gap-1 border border-[var(--border-medium)] bg-[#141118] px-2 py-1 font-mono text-[0.65rem] text-[var(--text)]"
                >
                  {copiedKey === "duneui-code" ? <Check size={11} /> : <Copy size={11} />}
                  {copiedKey === "duneui-code" ? "Copied" : "Copy"}
                </button>
              </div>
            ) : (
              <div className="relative z-10">
                {comp === "button" && (
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        className="px-6 py-3 text-sm font-semibold text-black transition-[filter] hover:brightness-110"
                        style={{ background: theme.hex, borderRadius: radius }}
                      >
                        Deploy primitive →
                      </button>
                      <button
                        type="button"
                        className="border px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/5"
                        style={{ borderColor: theme.hex, color: theme.hex, borderRadius: radius }}
                      >
                        Outline
                      </button>
                      <button
                        type="button"
                        className="px-4 py-3 text-sm font-medium text-[var(--muted-strong)] transition-colors hover:text-[var(--text)]"
                        style={{ borderRadius: radius }}
                      >
                        Ghost
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className="px-3 py-1.5 text-xs font-semibold text-black"
                        style={{ background: theme.hex, borderRadius: radius }}
                      >
                        Small
                      </button>
                      <button
                        type="button"
                        aria-label="Icon button"
                        className="flex h-9 w-9 items-center justify-center text-black"
                        style={{ background: theme.hex, borderRadius: radius }}
                      >
                        ↗
                      </button>
                      <button
                        type="button"
                        disabled
                        className="cursor-not-allowed px-3 py-1.5 text-xs font-semibold text-[var(--muted)] opacity-60"
                        style={{ background: "rgba(239,234,224,0.1)", borderRadius: radius }}
                      >
                        Disabled
                      </button>
                    </div>
                    <p className="font-mono text-[0.66rem] text-[var(--muted)]">
                      Change the accent and radius below — the markup updates live.
                    </p>
                  </div>
                )}
                {comp === "toggle" && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label="Toggle preview"
                    onClick={() => setOn((v) => !v)}
                    className="relative h-8 w-14 transition-colors"
                    style={{ background: on ? theme.hex : "rgba(239,234,224,0.15)", borderRadius: radius * 4 }}
                  >
                    <span
                      className="absolute top-1 h-6 w-6 rounded-full bg-white transition-all"
                      style={{ left: on ? "1.75rem" : "0.25rem" }}
                    />
                  </button>
                )}
                {comp === "pricing" && (
                  <article
                    className="w-60 border border-[var(--border-medium)] bg-[#100e13] p-5"
                    style={{ borderRadius: radius * 2 }}
                  >
                    <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.2em]" style={{ color: theme.hex }}>
                      Open source
                    </h4>
                    <p className="mt-2 font-display text-5xl leading-none font-black">
                      $0 <span className="font-mono text-xs font-normal text-[var(--muted)]">/forever</span>
                    </p>
                    <ul className="mt-4 space-y-1.5 font-mono text-[0.7rem] text-[var(--muted-strong)]">
                      <li>✓ 600+ components</li>
                      <li>✓ 0 KB runtime JS</li>
                      <li>✓ MIT licensed</li>
                    </ul>
                    <span
                      className="mt-5 inline-block px-4 py-2 text-xs font-semibold text-black"
                      style={{ background: theme.hex, borderRadius: radius }}
                    >
                      Copy markup
                    </span>
                  </article>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] bg-[#0b090d] px-4 py-3 font-mono text-[0.66rem] text-[var(--muted)]">
            <div className="flex items-center gap-2">
              <span>Accent</span>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Use ${t.id} accent`}
                  onClick={() => setTheme(t)}
                  className="h-4 w-4 rounded-full border"
                  style={{
                    background: t.hex,
                    borderColor: theme.id === t.id ? "#fff" : "transparent",
                  }}
                />
              ))}
            </div>
            <label className="flex items-center gap-2">
              Radius
              <input
                type="range"
                min={0}
                max={16}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-24 accent-[var(--flare)]"
                aria-label="Corner radius"
              />
              <span className="w-8 text-[var(--text)]">{radius}px</span>
            </label>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* -------------------------------------------------------------------------- */
/*  DuneUI Icons — searchable glyph browser                                    */
/* -------------------------------------------------------------------------- */

const GLYPHS: { name: string; d: string }[] = [
  { name: "spark", d: "M12 3l2.4 5.2L20 10.6l-4.2 3.8 1 5.6L12 17.2 7.2 20l1-5.6L4 10.6l5.6-2.4z" },
  { name: "orbit", d: "M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M3 12h18" },
  { name: "cube", d: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z M12 12l8-4.5 M12 12v9 M12 12L4 7.5" },
  { name: "terminal", d: "M4 17l6-5-6-5 M12 19h8" },
  { name: "shield", d: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" },
  { name: "arrow-ur", d: "M7 17L17 7 M9 7h8v8" },
  { name: "home", d: "M4 11l8-7 8 7 M6 10v10h12V10 M10 20v-6h4v6" },
  { name: "search", d: "M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M16 16l5 5" },
  { name: "bolt", d: "M13 3L5 14h6l-1 7 8-11h-6l1-7z" },
  { name: "layers", d: "M12 3l9 5-9 5-9-5 9-5z M3 13l9 5 9-5 M3 17.5l9 5 9-5" },
  { name: "lock", d: "M6 11h12v9H6z M8 11V8a4 4 0 0 1 8 0v3" },
  { name: "heart", d: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" },
  { name: "cloud", d: "M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17 18H7z" },
  { name: "code", d: "M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16" },
  { name: "eye", d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z" },
  { name: "moon", d: "M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z" },
  { name: "star", d: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" },
  { name: "globe", d: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18" },
  { name: "box", d: "M3 7l9-4 9 4v10l-9 4-9-4V7z M3 7l9 4 9-4 M12 11v10" },
  { name: "target", d: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M12 12h.01" },
  { name: "flag", d: "M5 21V4 M5 4h12l-2 4 2 4H5" },
  { name: "wand", d: "M5 19L17 7 M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" },
  { name: "grid", d: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z" },
  { name: "link", d: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" },
];

function DuneIconsDemo() {
  const [style, setStyle] = useState<"outline" | "duotone" | "two-tone">("duotone");
  const [query, setQuery] = useState("");
  const [stroke, setStroke] = useState(1.75);
  const [selected, setSelected] = useState("spark");
  const { copiedKey, copy } = useClipboard();

  const list = GLYPHS.filter((g) => g.name.includes(query.trim().toLowerCase()));
  const current = GLYPHS.find((g) => g.name === selected) ?? GLYPHS[0];
  const fill = style === "outline" ? "none" : style === "duotone" ? "rgba(255,201,60,0.22)" : "rgba(255,90,31,0.28)";
  const line = style === "two-tone" ? "#ff8a5b" : "#ffe9a3";

  const svg = `<svg viewBox="0 0 24 24" width="24" height="24" fill="${fill}" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">\n  <path d="${current.d}" />\n</svg>`;

  return (
    <Chrome
      title="duneui.dev / icons"
      accent="#ffc93c"
      right={
        <Seg
          value={style}
          options={["outline", "duotone", "two-tone"] as const}
          onChange={setStyle}
          accent="#ffc93c"
        />
      }
    >
      <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-3 py-2">
        <Search size={13} className="text-[var(--muted)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 606 glyphs…"
          aria-label="Search icons"
          className="w-full bg-transparent font-mono text-xs text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
        />
        <span className="shrink-0 font-mono text-[0.66rem] text-[var(--muted)]">{list.length}</span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-[1fr_12rem]">
        <div className="grid max-h-[17rem] grid-cols-6 content-start gap-px overflow-auto bg-[var(--border-subtle)] p-px sm:max-h-none">
          {list.map((g) => (
            <button
              key={g.name}
              type="button"
              onClick={() => setSelected(g.name)}
              aria-label={`Select ${g.name} icon`}
              className="flex aspect-square items-center justify-center bg-[#0b090d] transition-colors hover:bg-[#17131b]"
              style={selected === g.name ? { background: "rgba(255,201,60,0.14)" } : undefined}
            >
              <svg
                viewBox="0 0 24 24"
                fill={fill}
                stroke={line}
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d={g.d} />
              </svg>
            </button>
          ))}
          {list.length === 0 && (
            <p className="col-span-6 bg-[#0b090d] p-6 text-center font-mono text-xs text-[var(--muted)]">
              No glyph matches “{query}”.
            </p>
          )}
        </div>

        <aside className="flex flex-col gap-3 border-t border-[var(--border-subtle)] bg-[#0b090d] p-4 sm:border-t-0 sm:border-l">
          <div className="flex h-24 items-center justify-center border border-[var(--border-subtle)] bg-[#070608]">
            <svg
              viewBox="0 0 24 24"
              fill={fill}
              stroke={line}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-14 w-14"
            >
              <path d={current.d} />
            </svg>
          </div>
          <div className="font-mono text-xs text-[var(--text)]">{current.name}.svg</div>
          <label className="flex items-center gap-2 font-mono text-[0.66rem] text-[var(--muted)]">
            Stroke
            <input
              type="range"
              min={1}
              max={2.5}
              step={0.25}
              value={stroke}
              onChange={(e) => setStroke(Number(e.target.value))}
              aria-label="Stroke width"
              className="w-full accent-[#ffc93c]"
            />
            <span className="text-[var(--text)]">{stroke}</span>
          </label>
          <button
            type="button"
            onClick={() => copy(svg, "icon-svg")}
            className="mt-auto inline-flex items-center justify-center gap-1.5 bg-[#ffc93c] px-3 py-2 font-mono text-xs font-semibold text-[#060608]"
          >
            {copiedKey === "icon-svg" ? <Check size={12} /> : <Copy size={12} />}
            {copiedKey === "icon-svg" ? "Copied SVG" : "Copy SVG"}
          </button>
        </aside>
      </div>
    </Chrome>
  );
}

/* -------------------------------------------------------------------------- */
/*  ClearCut Studio — before / after matte                                     */
/* -------------------------------------------------------------------------- */

function Subject({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cc-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efeae0" />
          <stop offset="1" stopColor="#a39c8f" />
        </linearGradient>
        <radialGradient id="cc-glass" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffb08a" />
          <stop offset="1" stopColor="#5a1d0c" />
        </radialGradient>
      </defs>
      <path d="M100 14c26 22 40 56 38 96l-18 24H80l-18-24c-2-40 12-74 38-96z" fill="url(#cc-body)" />
      <circle cx="100" cy="76" r="17" fill="url(#cc-glass)" stroke="#060608" strokeWidth="4" />
      <path d="M62 110L34 150l28-8zM138 110l28 40-28-8z" fill="#ff5a1f" />
      <path d="M86 134h28l-14 40z" fill="#ffc93c" />
    </svg>
  );
}

function ClearCutDemo() {
  const [split, setSplit] = useState(50);

  return (
    <Chrome
      title="ccut.app / cutout"
      accent="#b8f23b"
      right={
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] text-[var(--ion-bright)]">
          <span className="orbital-beacon h-1.5 w-1.5 rounded-full bg-[var(--ion)]" />
          100% on-device
        </span>
      }
    >
      <div className="relative min-h-[300px] flex-1 select-none overflow-hidden">
        {/* After: transparent matte */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundImage:
              "linear-gradient(45deg, #1b2210 25%, #0d1008 25%), linear-gradient(-45deg, #1b2210 25%, #0d1008 25%), linear-gradient(45deg, #0d1008 75%, #1b2210 75%), linear-gradient(-45deg, #0d1008 75%, #1b2210 75%)",
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0",
          }}
        >
          <Subject className="h-56 w-56 drop-shadow-[0_0_28px_rgba(184,242,59,0.35)]" />
        </div>

        {/* Before: busy photo background */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - split}% 0 0)`,
            background:
              "radial-gradient(circle at 25% 25%, #7a3b1d 0%, transparent 38%), radial-gradient(circle at 80% 70%, #3c2a6a 0%, transparent 42%), linear-gradient(160deg, #1e2a3a, #0c1118)",
          }}
        >
          <div aria-hidden="true" className="absolute inset-0 opacity-50">
            {[
              ["8%", "12%", 54],
              ["70%", "18%", 38],
              ["18%", "72%", 70],
              ["78%", "62%", 46],
              ["48%", "86%", 30],
            ].map(([l, t, s], i) => (
              <span
                key={i}
                className="absolute rounded-full border border-white/20 bg-white/5"
                style={{ left: l as string, top: t as string, width: s as number, height: s as number }}
              />
            ))}
          </div>
          <Subject className="relative h-56 w-56" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-[var(--ion)] shadow-[0_0_14px_rgba(184,242,59,0.9)]"
          style={{ left: `${split}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--ion)] bg-[#0b0a0e] font-mono text-[0.65rem] text-[var(--ion-bright)]">
            ⇆
          </span>
        </div>

        <span className="pointer-events-none absolute top-3 left-3 bg-black/70 px-2 py-1 font-mono text-[0.65rem] text-[var(--muted-strong)]">
          Original
        </span>
        <span className="pointer-events-none absolute top-3 right-3 bg-black/70 px-2 py-1 font-mono text-[0.65rem] text-[var(--ion-bright)]">
          Cutout · alpha
        </span>

        <input
          type="range"
          min={4}
          max={96}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare original image against the ClearCut alpha cutout"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="grid grid-cols-3 border-t border-[var(--border-subtle)] bg-[#0b090d] font-mono text-[0.66rem]">
        {[
          ["Model", "WASM · 4.1 MB"],
          ["Matte time", "38 ms"],
          ["Uploads", "0 bytes"],
        ].map(([k, v], i) => (
          <div key={k} className={`px-4 py-2.5 ${i > 0 ? "border-l border-[var(--border-subtle)]" : ""}`}>
            <div className="text-[var(--muted)] uppercase tracking-[0.14em]">{k}</div>
            <div className="mt-0.5 text-[var(--text)]">{v}</div>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

/* -------------------------------------------------------------------------- */
/*  Looma One — mini offline suite with a working sheet                        */
/* -------------------------------------------------------------------------- */

function LoomaDemo() {
  const [mode, setMode] = useState<"docs" | "sheets" | "slides">("sheets");
  const [vals, setVals] = useState([42, 18, 31]);
  const [slide, setSlide] = useState(0);
  const total = vals.reduce((a, b) => a + b, 0);

  const SLIDES = ["Local-first by default", "One Rust core", "Your files, your disk"];
  const ROWS = ["Docs written", "Sheets synced", "Decks shipped"];

  return (
    <Chrome
      title="Q4-plan.looma — offline"
      accent="#c86bff"
      right={
        <Seg value={mode} options={["docs", "sheets", "slides"] as const} onChange={setMode} accent="#c86bff" />
      }
    >
      <div className="grid min-h-0 flex-1 grid-cols-[3rem_1fr]">
        <div className="flex flex-col items-center gap-3 border-r border-[var(--border-subtle)] bg-[#0b090d] py-3 font-mono text-[0.6rem] text-[var(--muted)]">
          {(["docs", "sheets", "slides"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-label={`Open ${m}`}
              className="flex h-8 w-8 items-center justify-center border text-[0.65rem] uppercase"
              style={
                mode === m
                  ? { borderColor: "#c86bff", color: "#e5b8ff", background: "rgba(200,107,255,0.12)" }
                  : { borderColor: "var(--border-subtle)" }
              }
            >
              {m[0]}
            </button>
          ))}
        </div>

        <div className="min-h-[300px] p-5">
          {mode === "docs" && (
            <div className="mx-auto max-w-md bg-[#efeae0] p-6 text-[#18141c] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
              <h4 className="font-display text-3xl leading-none font-black">Q4 Architecture RFC</h4>
              <p className="mt-3 text-[0.78rem] leading-relaxed">
                Every document lives on disk in an open format. The Rust core opens in milliseconds,
                works offline, and syncs only when you ask it to.
              </p>
              <ul className="mt-3 space-y-1 text-[0.78rem]">
                <li>— Zero accounts required</li>
                <li>— Plain-file export, always</li>
                <li>
                  — Cold start under 120 ms
                  <span className="ml-0.5 inline-block h-3.5 w-px animate-pulse bg-[#18141c] align-middle" />
                </li>
              </ul>
              <div className="mt-4 font-mono text-[0.62rem] text-[#7a6f66]">Saved locally · 0 ms network latency</div>
            </div>
          )}

          {mode === "sheets" && (
            <div>
              <div className="grid grid-cols-[1fr_6rem] border border-[var(--border-medium)] font-mono text-xs">
                <div className="border-b border-[var(--border-subtle)] bg-[#14111a] px-3 py-2 text-[var(--muted)]">Metric</div>
                <div className="border-b border-l border-[var(--border-subtle)] bg-[#14111a] px-3 py-2 text-[var(--muted)]">This week</div>
                {ROWS.map((r, i) => (
                  <div key={r} className="contents">
                    <div className="border-b border-[var(--border-subtle)] px-3 py-2 text-[var(--muted-strong)]">{r}</div>
                    <input
                      type="number"
                      value={vals[i]}
                      min={0}
                      aria-label={r}
                      onChange={(e) => {
                        const next = [...vals];
                        next[i] = Number(e.target.value) || 0;
                        setVals(next);
                      }}
                      className="w-full border-b border-l border-[var(--border-subtle)] bg-transparent px-3 py-2 text-[var(--text)] outline-none focus:bg-[rgba(200,107,255,0.1)]"
                    />
                  </div>
                ))}
                <div className="px-3 py-2 text-[var(--nebula-bright)]">=SUM(B2:B4)</div>
                <div className="border-l border-[var(--border-subtle)] px-3 py-2 font-semibold text-[var(--ion-bright)]">{total}</div>
              </div>
              <div className="mt-5 flex h-24 items-end gap-3">
                {vals.map((v, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                    <div
                      className="w-full bg-[var(--nebula)] transition-[height] duration-300"
                      style={{ height: `${Math.min(100, (v / Math.max(total, 1)) * 100 * 1.6)}%` }}
                    />
                    <span className="font-mono text-[0.6rem] text-[var(--muted)]">{ROWS[i].split(" ")[0]}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 font-mono text-[0.66rem] text-[var(--muted)]">Edit a cell — formulas recalculate on-device.</p>
            </div>
          )}

          {mode === "slides" && (
            <div className="grid grid-cols-[5rem_1fr] gap-4">
              <div className="flex flex-col gap-2">
                {SLIDES.map((s, i) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className="flex aspect-video items-center justify-center border bg-[#14111a] font-mono text-[0.6rem]"
                    style={
                      slide === i
                        ? { borderColor: "#c86bff", color: "#e5b8ff" }
                        : { borderColor: "var(--border-subtle)", color: "var(--muted)" }
                    }
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div className="relative flex aspect-video flex-col justify-end overflow-hidden border border-[var(--border-medium)] bg-[linear-gradient(135deg,#1a1022,#3a1408)] p-5">
                <div
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ff8a5b,#5a1d0c_70%)]"
                />
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[var(--nebula-bright)] uppercase">
                  Slide {slide + 1} / 3
                </span>
                <h4 className="mt-1 font-display text-3xl leading-[0.95] font-black">{SLIDES[slide]}</h4>
                <span className="mt-2 font-mono text-[0.62rem] text-[var(--muted-strong)]">60 FPS canvas · linked to Docs &amp; Sheets</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Chrome>
  );
}

export function ProjectMicroDemo({ projectId }: { projectId: string }) {
  if (projectId === "duneui") return <DuneUiDemo />;
  if (projectId === "duneui-icons") return <DuneIconsDemo />;
  if (projectId === "clearcut-studio") return <ClearCutDemo />;
  return <LoomaDemo />;
}
