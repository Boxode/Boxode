import type { CSSProperties } from "react";
import { ORRERY_METEORS, ORRERY_STARS } from "./orrery-config";

export function OrreryBackdrop({ enableMeteors }: { enableMeteors: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-96 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-96 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.18)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orbital-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_50%,#000_30%,transparent_95%)]"
      />

      {/* Deep-Space Starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {ORRERY_STARS.map((star, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
            }}
          />
        ))}
      </div>

      {/* Shooting Stars (disabled on low-tier PCs) */}
      {enableMeteors && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {ORRERY_METEORS.map((m, i) => (
            <span
              key={i}
              className="animate-cosmic-meteor absolute h-px opacity-0 will-change-transform"
              style={
                {
                  top: m.top,
                  left: m.left,
                  width: `${m.width}px`,
                  background:
                    "linear-gradient(90deg, rgba(224,242,254,0.95) 0%, rgba(56,189,248,0.5) 32%, transparent 100%)",
                  boxShadow: "0 0 8px rgba(56,189,248,0.6)",
                  "--meteor-duration": m.duration,
                  "--meteor-delay": m.delay,
                } as CSSProperties
              }
            >
              <span className="absolute -top-[1.5px] left-0 h-1 w-1 rounded-full bg-white shadow-[0_0_8px_2px_rgba(125,211,252,0.95)]" />
            </span>
          ))}
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/35"
      >
        RA 04h 18m · DEC +22° 09&prime;
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-4 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/35"
      >
        4 ACTIVE SATELLITES // SYNC 100%
      </div>
    </>
  );
}
