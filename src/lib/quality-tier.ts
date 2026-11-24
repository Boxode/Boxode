export type QualityTier = "high" | "medium" | "low";

interface NavigatorExtended extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
  getBattery?: () => Promise<{
    charging: boolean;
    level: number;
  }>;
}

/**
 * Checks whether hardware-accelerated WebGL is available.
 * Rejects software renderers (SwiftShader, llvmpipe, Microsoft Basic Render Driver)
 * so low-end PCs never stall trying to rasterize 3D shaders on CPU.
 */
function hasHardwareWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) as
        | WebGL2RenderingContext
        | null) ||
      (canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) as
        | WebGLRenderingContext
        | null);

    if (!gl) return false;

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    if (debugInfo) {
      const renderer = String(
        gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? ""
      ).toLowerCase();
      if (
        renderer.includes("swiftshader") ||
        renderer.includes("llvmpipe") ||
        renderer.includes("software") ||
        renderer.includes("basic render")
      ) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Automatically classifies the current device into "low", "medium", or "high"
 * graphics capability based on CPU cores, RAM, WebGL hardware acceleration,
 * battery saver, network data-saver, viewport, and prefers-reduced-motion.
 */
export async function detectQualityTier(): Promise<QualityTier> {
  if (typeof window === "undefined") return "low";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "low";
  }

  const nav = navigator as NavigatorExtended;

  if (nav.connection?.saveData) {
    return "low";
  }

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;

  // Very low-resource PCs / budget laptops / old hardware
  if (cores <= 2 || memory <= 2) {
    return "low";
  }

  if (!hasHardwareWebGL()) {
    return "low";
  }

  try {
    if (nav.getBattery) {
      const battery = await nav.getBattery();
      if (!battery.charging && battery.level < 0.2) {
        return "low";
      }
    }
  } catch {
    // Battery API restricted; safely ignore
  }

  // Mid-range laptops, integrated GPUs, or mobile viewports
  if (cores <= 4 || memory <= 4 || window.innerWidth < 1024) {
    return "medium";
  }

  return "high";
}

export const TIER_CONFIG: Record<
  QualityTier,
  {
    enableWebGL: boolean;
    starCount: number;
    dpr: [number, number];
    targetFps: number;
    enableCursorGlow: boolean;
    enableCardTilt: boolean;
    enableMeteors: boolean;
    enableSvgGlowFilter: boolean;
  }
> = {
  high: {
    enableWebGL: true,
    starCount: 1250,
    dpr: [1, 1.75],
    targetFps: 60,
    enableCursorGlow: true,
    enableCardTilt: true,
    enableMeteors: true,
    enableSvgGlowFilter: true,
  },
  medium: {
    enableWebGL: true,
    starCount: 480,
    dpr: [1, 1.25],
    targetFps: 30,
    enableCursorGlow: false,
    enableCardTilt: false,
    enableMeteors: true,
    enableSvgGlowFilter: false,
  },
  low: {
    enableWebGL: false,
    starCount: 0,
    dpr: [1, 1],
    targetFps: 0,
    enableCursorGlow: false,
    enableCardTilt: false,
    enableMeteors: false,
    enableSvgGlowFilter: false,
  },
};
