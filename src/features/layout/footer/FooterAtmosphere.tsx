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
      {/* Seamless top dissolve from page void (#04060C) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#04060c] via-[#04060c]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-[300px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(129,140,248,0.07)_46%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orbital-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_12%,#000_36%,#000_82%,transparent_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FOOTER_STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#E0F2FE] shadow-[0_0_8px_rgba(125,211,252,0.8)]"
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

export function FooterHorizonArc() {
  return (
    <>
      <div
        aria-hidden="true"
        className="horizon-glow pointer-events-none absolute -bottom-[300px] left-1/2 z-10 h-[400px] w-[1040px] -translate-x-1/2 rounded-[100%] border-t-2 border-[rgba(186,230,253,0.82)] bg-[radial-gradient(closest-side,#03060d_73%,#0d2a49_91%,#38bdf8_100%)] shadow-[0_-34px_120px_-6px_rgba(56,189,248,0.58),0_-10px_40px_-4px_rgba(186,230,253,0.45)] sm:w-[1760px] lg:w-[2380px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[314px] left-1/2 z-10 h-[400px] w-[1090px] -translate-x-1/2 rounded-[100%] border-t border-dashed border-[rgba(129,140,248,0.42)] sm:w-[1820px] lg:w-[2460px]"
      />
    </>
  );
}
