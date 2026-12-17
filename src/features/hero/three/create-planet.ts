import * as THREE from "three";
import type { ProjectAura } from "@/data/ecosystem";
import { AURA_HEX } from "./starfield-shaders";

const SATELLITES = [
  { radius: 3.9, speed: 0.34, offset: 0, tilt: 0.34, color: AURA_HEX.flare },
  { radius: 4.6, speed: -0.24, offset: 1.55, tilt: -0.42, color: AURA_HEX.solar },
  { radius: 5.3, speed: 0.19, offset: 3.1, tilt: 0.22, color: AURA_HEX.ion },
  { radius: 6.0, speed: -0.14, offset: 4.65, tilt: -0.3, color: AURA_HEX.nebula },
];

const PLANET_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPos = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const PLANET_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0, 0, 0)), hash(i + vec3(1, 0, 0)), f.x),
          mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
          mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 lightDir = normalize(vec3(-0.75, 0.55, 0.62));
    float diff = clamp(dot(n, lightDir), 0.0, 1.0);

    // Banded gas-giant surface, warped by turbulence
    float warp = fbm(vPos * 1.4 + vec3(uTime * 0.02, 0.0, 0.0));
    float bands = sin(vPos.y * 5.2 + warp * 4.5) * 0.5 + 0.5;
    float detail = fbm(vPos * 4.0 + warp * 2.0);
    float tone = mix(bands, detail, 0.42);

    vec3 dark = vec3(0.035, 0.03, 0.045);
    vec3 surface = mix(dark, uColor * 0.62, tone);
    surface = mix(surface, vec3(1.0, 0.93, 0.82), smoothstep(0.72, 1.0, tone) * 0.24);

    float fres = pow(1.0 - clamp(dot(n, vView), 0.0, 1.0), 2.6);
    vec3 col = surface * (0.06 + diff * 1.18);
    col += uColor * fres * (0.7 + uPulse * 0.9) * (0.25 + diff * 0.9);
    // Terminator glow
    col += uColor * smoothstep(0.0, 0.18, diff) * smoothstep(0.34, 0.0, diff) * 0.35;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const ATMOS_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;
  void main() {
    float d = abs(dot(normalize(vNormal), vView));
    float a = pow(d, 3.4) * (0.42 + uPulse * 0.5);
    gl_FragColor = vec4(uColor, a);
  }
`;

function orbitLine(radius: number, color: THREE.Color, opacity: number) {
  const pts: THREE.Vector3[] = [];
  const seg = 160;
  for (let i = 0; i <= seg; i++) {
    const t = (i / seg) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(t) * radius, 0, Math.sin(t) * radius));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return { line: new THREE.Line(geo, mat), geo, mat };
}

/**
 * Boxode's signature hero body: a procedural gas-giant lit from the upper-left,
 * wrapped by a tilted orbit system. The whole rig recolors to the hovered project's aura.
 */
export function createPlanetRig(initialAura: ProjectAura) {
  const rig = new THREE.Group();
  rig.position.set(0, 0.4, -4.5);

  const targetColor = new THREE.Color(AURA_HEX[initialAura]);
  const currentColor = new THREE.Color(AURA_HEX[initialAura]);

  const uniforms = {
    uColor: { value: currentColor },
    uTime: { value: 0 },
    uPulse: { value: 0 },
  };

  const planetGeo = new THREE.SphereGeometry(2.35, 96, 96);
  const planetMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: PLANET_VERTEX,
    fragmentShader: PLANET_FRAGMENT,
  });
  const planet = new THREE.Mesh(planetGeo, planetMat);

  const atmoGeo = new THREE.SphereGeometry(2.78, 64, 64);
  const atmoMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: PLANET_VERTEX,
    fragmentShader: ATMOS_FRAGMENT,
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const atmosphere = new THREE.Mesh(atmoGeo, atmoMat);
  rig.add(atmosphere, planet);

  // Orbit system: one tilted plane group with ring lines and satellites
  const system = new THREE.Group();
  system.rotation.set(0.42, 0, -0.32);
  rig.add(system);

  const orbits = SATELLITES.map((sat, i) => orbitLine(sat.radius, currentColor, i === 0 ? 0.34 : 0.18));
  orbits.forEach((o) => system.add(o.line));

  const satGeo = new THREE.SphereGeometry(0.1, 16, 16);
  const satMats: THREE.MeshBasicMaterial[] = [];
  const satMeshes: THREE.Mesh[] = [];
  for (const sat of SATELLITES) {
    const mat = new THREE.MeshBasicMaterial({ color: sat.color });
    const mesh = new THREE.Mesh(satGeo, mat);
    satMats.push(mat);
    satMeshes.push(mesh);
    system.add(mesh);
  }

  const baseX = { value: 0 };

  return {
    object: rig,
    setAura(aura: ProjectAura) {
      targetColor.set(AURA_HEX[aura]);
    },
    /** Slide the planet to the right on landscape screens, center it above the copy on portrait. */
    layout(aspect: number, canvasHeight: number, anchorPx?: number) {
      if (aspect > 1.25) {
        baseX.value = Math.min(5.6, aspect * 3.1);
        // Anchor to the headline's "UI primitives" line when known; else ~51% down the first screen.
        const halfH = Math.tan((52 / 2) * (Math.PI / 180)) * 17;
        const targetPx = anchorPx ?? Math.min(window.innerHeight * 0.515, canvasHeight * 0.55);
        const y = halfH - (targetPx / Math.max(1, canvasHeight)) * halfH * 2;
        rig.position.set(baseX.value, y, -5);
        rig.scale.setScalar(0.72);
      } else {
        baseX.value = 0;
        rig.position.set(0, 4.2, -5);
        rig.scale.setScalar(0.55);
      }
    },
    update(elapsed: number, dt: number, pointer: { x: number; y: number }, pulse: number) {
      currentColor.lerp(targetColor, Math.min(1, dt * 4.5));
      orbits.forEach((o) => o.mat.color.copy(currentColor));
      uniforms.uTime.value = elapsed;
      uniforms.uPulse.value = pulse;

      planet.rotation.y = elapsed * 0.05;
      rig.rotation.y += (pointer.x * 0.16 - rig.rotation.y) * Math.min(1, dt * 2);
      rig.rotation.x += (-pointer.y * 0.1 - rig.rotation.x) * Math.min(1, dt * 2);

      satMeshes.forEach((mesh, i) => {
        const sat = SATELLITES[i];
        const angle = elapsed * sat.speed + sat.offset;
        mesh.position.set(Math.cos(angle) * sat.radius, 0, Math.sin(angle) * sat.radius);
      });
    },
    dispose() {
      planetGeo.dispose();
      planetMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      orbits.forEach((o) => {
        o.geo.dispose();
        o.mat.dispose();
      });
      satGeo.dispose();
      satMats.forEach((m) => m.dispose());
    },
  };
}
