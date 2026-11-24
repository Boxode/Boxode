export function HeroPlanetaryHorizon() {
  return (
    <>
      <div
        aria-hidden="true"
        className="horizon-glow pointer-events-none absolute -bottom-[310px] left-1/2 z-10 h-[420px] w-[1040px] -translate-x-1/2 rounded-[100%] border-t-2 border-[rgba(186,230,253,0.75)] bg-[radial-gradient(closest-side,#03050b_74%,#0c2642_91%,#38bdf8_100%)] shadow-[0_-32px_120px_-6px_rgba(56,189,248,0.52),0_-8px_36px_-4px_rgba(186,230,253,0.45)] sm:w-[1760px] lg:w-[2350px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[322px] left-1/2 z-10 h-[420px] w-[1080px] -translate-x-1/2 rounded-[100%] border-t border-dashed border-[rgba(129,140,248,0.3)] sm:w-[1800px] lg:w-[2420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/88 to-transparent"
      />
    </>
  );
}
