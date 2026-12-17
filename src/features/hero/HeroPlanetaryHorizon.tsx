const TICKER = [
  "DuneUI v2.0 · 600+ components",
  "DuneUI Icons · 1,818 SVGs",
  "ClearCut Studio · WASM + BYOK AI",
  "Looma One · Rust + Tauri v2",
  "MIT & Open Core",
  "Zero runtime JS",
  "Local-first by default",
];

/** Bottom-of-hero mission ticker; replaces the old planetary horizon arc. */
export function HeroPlanetaryHorizon() {
  const items = [...TICKER, ...TICKER];
  return (
    <div
      aria-hidden="true"
      className="relative z-20 overflow-hidden border-y border-[var(--border-subtle)] bg-[#060608]/80 py-3 backdrop-blur-md"
    >
      <div className="animate-ticker flex w-max items-center gap-10 whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[var(--muted)]">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            {item}
            <span className="text-[var(--flare)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
