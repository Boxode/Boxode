const FOOTER_STARS = [
  { top: "12%", left: "8%", size: 2, opacity: 0.65 },
  { top: "24%", left: "19%", size: 1.5, opacity: 0.45 },
  { top: "15%", left: "37%", size: 2, opacity: 0.55 },
  { top: "9%", left: "62%", size: 2.5, opacity: 0.7 },
  { top: "22%", left: "78%", size: 1.5, opacity: 0.5 },
  { top: "14%", left: "91%", size: 2, opacity: 0.6 },
  { top: "48%", left: "6%", size: 1.5, opacity: 0.4 },
  { top: "56%", left: "94%", size: 2, opacity: 0.55 },
];

export function FooterBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="orbital-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent_0%,#000_40%,transparent_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FOOTER_STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#fff1d6] shadow-[0_0_8px_rgba(255,138,91,0.8)]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>
    </>
  );
}

/** Ember limb of a planet cresting below the wordmark. */
export function FooterHorizonArc() {
  return (
    <div
      aria-hidden="true"
      className="horizon-glow pointer-events-none absolute -bottom-[470px] left-1/2 z-0 h-[640px] w-[1400px] -translate-x-1/2 rounded-[100%] border-t border-[rgba(255,138,91,0.6)] bg-[radial-gradient(closest-side,#060608_82%,#3a1408_93%,#ff5a1f_100%)] opacity-80 shadow-[0_-20px_120px_-10px_rgba(255,90,31,0.45)] sm:w-[2000px] lg:w-[2600px]"
    />
  );
}
