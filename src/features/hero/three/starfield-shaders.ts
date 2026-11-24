import type { ProjectAura } from "@/data/ecosystem";

export const AURA_HEX: Record<ProjectAura, string> = {
  cyan: "#38BDF8",
  amber: "#F59E0B",
  emerald: "#10B981",
  violet: "#818CF8",
};

export const STAR_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform vec2 uPointer;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;

    pos.x += sin(uTime * 0.16 + aPhase) * 0.36;
    pos.y += cos(uTime * 0.13 + aPhase * 1.45) * 0.28;

    float depthFactor = clamp((pos.z + 30.0) / 36.0, 0.14, 1.0);
    pos.xy += uPointer * (2.1 * depthFactor);

    vec2 pointerWorld = uPointer * vec2(12.0, 7.0);
    vec2 diff = pos.xy - pointerWorld;
    float dist = length(diff);
    float disturb = smoothstep(4.2, 0.0, dist) * depthFactor;
    pos.xy += normalize(diff + vec2(0.0001)) * disturb * 0.44;

    pos.z += uPulse * 1.9 * depthFactor;
    pos.xy *= 1.0 + (uPulse * 0.035 * depthFactor);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.64 + 0.36 * sin(uTime * 1.45 + aPhase * 6.2831);
    vAlpha = twinkle * (0.36 + 0.56 * depthFactor) * (1.0 + uPulse * 0.45);

    float size = aScale * uPixelRatio * (42.0 / max(1.0, -mvPosition.z));
    gl_PointSize = clamp(size, 1.0, 5.6);
  }
`;

export const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 26.0);
    float halo = smoothstep(0.5, 0.04, d) * 0.46;
    gl_FragColor = vec4(vColor, (core + halo) * vAlpha);
  }
`;

export function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
