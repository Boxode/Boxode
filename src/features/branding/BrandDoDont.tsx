import { CheckCircle2, XCircle } from "lucide-react";

const DO_ITEMS = [
  "Use the white wordmark (`/svg/WLWT.svg`) on `#060608` cosmic backgrounds and dark developer docs.",
  "Maintain clear space around the emblem equal to at least 50% of the cube height on all four sides.",
  "Preserve the original SVG aspect ratio and faceted shading when scaling.",
  "Link directly to `https://boxode.org` or the specific GitHub repository when referencing Boxode tools.",
];

const DONT_ITEMS = [
  "Do not stretch, skew, rotate, or distort the isometric cube geometry.",
  "Do not place the dark logo on dark backgrounds or apply heavy rainbow gradients/neon drop-shadows.",
  "Do not combine the Boxode mark with third-party logos in a way that implies official partnership or sponsorship.",
  "Do not label modified forks as official Boxode releases without written permission.",
];

export function BrandDoDont() {
  return (
    <section>
      <div className="mb-6">
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--flare-bright)]">
          04 // USAGE RULES
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
          Do&rsquo;s &amp; Don&rsquo;ts
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-[18px] border border-[rgba(184,242,59,0.28)] bg-[rgba(184,242,59,0.05)] p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#d6ff7a]">
            <CheckCircle2 size={15} />
            <span>DO — RECOMMENDED USAGE</span>
          </div>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--muted-strong)]">
            {DO_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b8f23b]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[18px] border border-[rgba(244,63,94,0.28)] bg-[rgba(244,63,94,0.05)] p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FDA4AF]">
            <XCircle size={15} />
            <span>DON&rsquo;T — AVOID THESE</span>
          </div>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--muted-strong)]">
            {DONT_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F43F5E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
