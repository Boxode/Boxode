import type { ProjectAura } from "@/data/ecosystem";

export const AURA_COLORS: Record<ProjectAura, { primary: string; glow: string }> = {
  cyan: { primary: "#38BDF8", glow: "rgba(56,189,248,0.6)" },
  amber: { primary: "#F59E0B", glow: "rgba(245,158,11,0.6)" },
  emerald: { primary: "#10B981", glow: "rgba(16,185,129,0.6)" },
  violet: { primary: "#818CF8", glow: "rgba(129,140,248,0.6)" },
};

export const ORBIT_CONFIG = [
  { rx: 150, ry: 50, speed: 0.34, startAngle: 0.25 },
  { rx: 215, ry: 74, speed: -0.25, startAngle: 1.95 },
  { rx: 280, ry: 98, speed: 0.19, startAngle: 3.45 },
  { rx: 344, ry: 122, speed: -0.15, startAngle: 5.05 },
];

export const ORRERY_CX = 400;
export const ORRERY_CY = 185;

export const ORRERY_STARS = [
  { top: "7%", left: "6%", size: 2, opacity: 0.85, color: "#E0F2FE" },
  { top: "14%", left: "15%", size: 1.5, opacity: 0.55, color: "#FFFFFF" },
  { top: "9%", left: "26%", size: 2.2, opacity: 0.75, color: "#BAE6FD" },
  { top: "22%", left: "9%", size: 1.5, opacity: 0.45, color: "#FFFFFF" },
  { top: "31%", left: "4%", size: 2, opacity: 0.65, color: "#C4B5FD" },
  { top: "18%", left: "38%", size: 1.4, opacity: 0.5, color: "#FFFFFF" },
  { top: "8%", left: "48%", size: 2, opacity: 0.7, color: "#FFF3DB" },
  { top: "12%", left: "61%", size: 1.6, opacity: 0.6, color: "#E0F2FE" },
  { top: "6%", left: "74%", size: 2.4, opacity: 0.85, color: "#7DD3FC" },
  { top: "19%", left: "84%", size: 1.5, opacity: 0.55, color: "#FFFFFF" },
  { top: "11%", left: "93%", size: 2, opacity: 0.75, color: "#C4B5FD" },
  { top: "29%", left: "91%", size: 1.5, opacity: 0.5, color: "#FFFFFF" },
  { top: "42%", left: "96%", size: 2.2, opacity: 0.7, color: "#BAE6FD" },
  { top: "54%", left: "7%", size: 1.8, opacity: 0.6, color: "#FFF3DB" },
  { top: "66%", left: "12%", size: 2.2, opacity: 0.8, color: "#7DD3FC" },
  { top: "78%", left: "5%", size: 1.5, opacity: 0.5, color: "#FFFFFF" },
  { top: "86%", left: "18%", size: 2, opacity: 0.7, color: "#E0F2FE" },
  { top: "91%", left: "32%", size: 1.4, opacity: 0.5, color: "#FFFFFF" },
  { top: "84%", left: "46%", size: 1.8, opacity: 0.6, color: "#C4B5FD" },
  { top: "90%", left: "63%", size: 2.2, opacity: 0.75, color: "#BAE6FD" },
  { top: "82%", left: "78%", size: 1.6, opacity: 0.55, color: "#FFFFFF" },
  { top: "88%", left: "89%", size: 2.4, opacity: 0.85, color: "#FFF3DB" },
  { top: "71%", left: "94%", size: 1.6, opacity: 0.6, color: "#E0F2FE" },
  { top: "62%", left: "87%", size: 1.4, opacity: 0.45, color: "#FFFFFF" },
];

export const ORRERY_METEORS = [
  { top: "12%", left: "82%", duration: "8.2s", delay: "0.4s", width: 115 },
  { top: "24%", left: "94%", duration: "10.6s", delay: "3.8s", width: 140 },
  { top: "10%", left: "44%", duration: "12.4s", delay: "6.5s", width: 95 },
];
