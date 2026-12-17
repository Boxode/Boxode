import * as THREE from "three";
import {
  createSeededRandom,
  STAR_FRAGMENT_SHADER,
  STAR_VERTEX_SHADER,
} from "./starfield-shaders";

export function createStarfield(count: number, pixelRatio: number) {
  const rand = createSeededRandom(20260719);
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  const palette = [
    new THREE.Color("#efeae0"),
    new THREE.Color("#fff1d6"),
    new THREE.Color("#ff5a1f"),
    new THREE.Color("#ff8a5b"),
    new THREE.Color("#c86bff"),
  ];

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (rand() - 0.5) * 42;
    positions[i3 + 1] = (rand() - 0.5) * 26;
    positions[i3 + 2] = -28 + rand() * 32;

    scales[i] = 0.5 + Math.pow(rand(), 2.15) * 2.25;
    phases[i] = rand();

    const r = rand();
    const c =
      r < 0.52
        ? palette[0]
        : r < 0.7
          ? palette[1]
          : r < 0.85
            ? palette[2]
            : r < 0.94
              ? palette[3]
              : palette[4];

    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));

  const smoothedPointer = new THREE.Vector2(0, 0);
  const uniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uPixelRatio: { value: pixelRatio },
  };

  const material = new THREE.ShaderMaterial({
    vertexShader: STAR_VERTEX_SHADER,
    fragmentShader: STAR_FRAGMENT_SHADER,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  return {
    object: points,
    update(elapsed: number, dt: number, pointer: { x: number; y: number }, pulse: number) {
      uniforms.uTime.value = elapsed;
      uniforms.uPulse.value = pulse;
      const lerp = Math.min(1, dt * 3.2);
      smoothedPointer.x += (pointer.x - smoothedPointer.x) * lerp;
      smoothedPointer.y += (pointer.y - smoothedPointer.y) * lerp;
      uniforms.uPointer.value.copy(smoothedPointer);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
