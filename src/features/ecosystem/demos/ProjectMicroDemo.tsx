"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, Lock } from "lucide-react";
import { useQualityTier } from "@/providers/QualityTierProvider";

function DuneUiDemo({ animate }: { animate: boolean }) {
  return (
    <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-[12px] border border-[rgba(56,189,248,0.22)] bg-[#040813] p-3.5">
      <div aria-hidden="true" className="orbital-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative z-10 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#7DD3FC]">
        <span className="inline-flex items-center gap-1.5">
          <Layers size={11} />
          TAILWIND V4 PRIMITIVES
        </span>
        <span className="rounded bg-[#38BDF8]/15 px-1.5 py-0.5 text-[#BAE6FD]">0 KB JS</span>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2">
        {["Navbar", "Bento", "Command"].map((label, idx) => (
          <motion.div
            key={label}
            animate={
              animate
                ? {
                    borderColor: [
                      "rgba(56,189,248,0.18)",
                      "rgba(125,211,252,0.55)",
                      "rgba(56,189,248,0.18)",
                    ],
                    y: [0, -2, 0],
                  }
                : undefined
            }
            transition={{ duration: 3.2, delay: idx * 0.55, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-md border border-[rgba(56,189,248,0.24)] bg-[#081224]/90 p-2"
          >
            <div className="h-1.5 w-8 rounded-full bg-[#38BDF8]/65" />
            <div className="mt-1.5 h-1 w-full rounded-full bg-white/15" />
            <div className="mt-1.5 font-mono text-[0.55rem] text-[var(--muted-strong)]">{label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const GLYPHS = [
  "M12 3v18M3 12h18",
  "M12 4l8 8-8 8-8-8z",
  "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",
  "M4 7h16M4 12h10M4 17h13",
  "M12 3l2.6 5.4L20 9.3l-4 3.9.9 5.5L12 16l-4.9 2.7.9-5.5-4-3.9 5.4-.9z",
  "M6 18L18 6M9 6h9v9",
];

function DuneIconsDemo({ animate }: { animate: boolean }) {
  return (
    <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-[12px] border border-[rgba(245,158,11,0.24)] bg-[#07080F] p-3.5">
      <div className="relative z-10 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#FDE68A]">
        <span>24×24 OPTICAL GRID</span>
        <span className="rounded bg-[#F59E0B]/15 px-1.5 py-0.5 text-[#FDE68A]">1,818 SVGs</span>
      </div>

      <div className="relative z-10 grid grid-cols-6 gap-2">
        {GLYPHS.map((d, idx) => (
          <motion.div
            key={idx}
            animate={
              animate
                ? {
                    borderColor: [
                      "rgba(245,158,11,0.14)",
                      "rgba(253,230,138,0.65)",
                      "rgba(245,158,11,0.14)",
                    ],
                    scale: [1, 1.07, 1],
                  }
                : undefined
            }
            transition={{ duration: 2.8, delay: idx * 0.35, repeat: Infinity, ease: "easeInOut" }}
            className="flex aspect-square items-center justify-center rounded-md border border-[rgba(245,158,11,0.24)] bg-[#110F0A]/90"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d={d} />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ClearCutDemo({ animate }: { animate: boolean }) {
  return (
    <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-[12px] border border-[rgba(16,185,129,0.25)] bg-[#040B0B] p-3.5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(45deg, #10b981 25%, transparent 25%), linear-gradient(-45deg, #10b981 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #10b981 75%), linear-gradient(-45deg, transparent 75%, #10b981 75%)",
          backgroundSize: "14px 14px",
          backgroundPosition: "0 0, 0 7px, 7px -7px, -7px 0px",
        }}
      />
      {animate && (
        <div className="pointer-events-none absolute inset-y-0 left-0 right-1 z-10 overflow-hidden">
          <div className="animate-scanner-sweep h-full w-full">
            <div className="h-full w-[2px] bg-[#34D399] shadow-[0_0_16px_4px_rgba(16,185,129,0.85)]" />
          </div>
        </div>
      )}
      <div className="relative z-20 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#6EE7B7]">
        <span className="inline-flex items-center gap-1.5">
          <Lock size={11} />
          WASM + BYOK AI STUDIO
        </span>
        <span className="rounded bg-[#10B981]/15 px-1.5 py-0.5 text-[#A7F3D0]">0 KB CLOUD</span>
      </div>
      <div className="relative z-20 flex items-center justify-between rounded-md border border-[#10B981]/25 bg-[#030A0A]/85 px-3 py-2 font-mono text-[0.62rem]">
        <span className="text-[var(--muted-strong)]">subject_mask.onnx</span>
        <span className="text-[#6EE7B7]">LOCAL · 60 FPS</span>
      </div>
    </div>
  );
}

function LoomaDemo({ animate }: { animate: boolean }) {
  return (
    <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-[12px] border border-[rgba(129,140,248,0.26)] bg-[#060714] p-3.5">
      <div className="relative z-10 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#C4B5FD]">
        <span className="inline-flex items-center gap-1.5">
          <Cpu size={11} />
          RUST + TAURI V2 CORE
        </span>
        <span className="rounded bg-[#818CF8]/15 px-1.5 py-0.5 text-[#DDD6FE]">OFFLINE</span>
      </div>
      <div className="relative z-10 flex items-center justify-between gap-2">
        {[
          { name: "Docs", color: "#38BDF8" },
          { name: "Sheets", color: "#10B981" },
          { name: "Slides", color: "#F43F5E" },
        ].map((pane, idx) => (
          <motion.div
            key={pane.name}
            animate={animate ? { opacity: [0.65, 1, 0.65] } : undefined}
            transition={{ duration: 2.6, delay: idx * 0.45, repeat: Infinity }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-white/10 bg-[#0B0F22]/90 py-2.5 font-mono text-[0.62rem] text-[var(--text)]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: pane.color, boxShadow: `0 0 8px ${pane.color}` }}
            />
            <span>{pane.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ProjectMicroDemo({ projectId }: { projectId: string }) {
  const { tier } = useQualityTier();
  const animate = tier !== "low";

  if (projectId === "duneui") return <DuneUiDemo animate={animate} />;
  if (projectId === "duneui-icons") return <DuneIconsDemo animate={animate} />;
  if (projectId === "clearcut-studio") return <ClearCutDemo animate={animate} />;
  return <LoomaDemo animate={animate} />;
}
