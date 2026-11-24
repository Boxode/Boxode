import * as THREE from "three";
import type { ProjectAura } from "@/data/ecosystem";
import { AURA_HEX } from "./starfield-shaders";

const SATELLITES = [
  { radius: 4.5, speed: 0.32, offset: 0, tilt: 0.35, color: "#38BDF8" },
  { radius: 5.15, speed: -0.25, offset: 1.55, tilt: -0.4, color: "#F59E0B" },
  { radius: 4.85, speed: 0.21, offset: 3.1, tilt: 0.5, color: "#10B981" },
  { radius: 5.55, speed: -0.18, offset: 4.65, tilt: -0.26, color: "#818CF8" },
];

export function createTesseractRig(initialAura: ProjectAura) {
  const rig = new THREE.Group();
  rig.position.set(0, 1.35, -4.5);

  const targetColor = new THREE.Color(AURA_HEX[initialAura]);
  const currentColor = new THREE.Color(AURA_HEX[initialAura]);

  const outerBox = new THREE.BoxGeometry(3.2, 3.2, 3.2);
  const innerBox = new THREE.BoxGeometry(1.75, 1.75, 1.75);
  const outerEdges = new THREE.EdgesGeometry(outerBox);
  const innerEdges = new THREE.EdgesGeometry(innerBox);
  outerBox.dispose();
  innerBox.dispose();

  const outerMat = new THREE.LineBasicMaterial({
    color: currentColor.clone(),
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
  });
  const innerMat = new THREE.LineBasicMaterial({
    color: currentColor.clone(),
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
  });

  const outerCube = new THREE.LineSegments(outerEdges, outerMat);
  const innerCube = new THREE.LineSegments(innerEdges, innerMat);
  rig.add(outerCube, innerCube);

  const ring1Geo = new THREE.TorusGeometry(4.6, 0.014, 12, 96);
  const ring2Geo = new THREE.TorusGeometry(5.45, 0.011, 12, 96);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: currentColor.clone(),
    transparent: true,
    opacity: 0.18,
    blending: THREE.AdditiveBlending,
  });
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: currentColor.clone(),
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
  });

  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.set(1.22, 0.26, 0);
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.set(1.05, -0.44, 0.5);
  rig.add(ring1, ring2);

  const satGeo = new THREE.SphereGeometry(0.095, 12, 12);
  const satMats: THREE.MeshBasicMaterial[] = [];
  const satMeshes: THREE.Mesh[] = [];

  for (const sat of SATELLITES) {
    const mat = new THREE.MeshBasicMaterial({ color: sat.color });
    const mesh = new THREE.Mesh(satGeo, mat);
    satMats.push(mat);
    satMeshes.push(mesh);
    rig.add(mesh);
  }

  return {
    object: rig,
    setAura(aura: ProjectAura) {
      targetColor.set(AURA_HEX[aura]);
    },
    update(elapsed: number, dt: number, pointer: { x: number; y: number }, pulse: number) {
      currentColor.lerp(targetColor, Math.min(1, dt * 4.5));

      outerMat.color.copy(currentColor);
      outerMat.opacity = 0.26 + pulse * 0.38;
      innerMat.color.copy(currentColor);
      innerMat.opacity = 0.44 + pulse * 0.42;
      ring1Mat.color.copy(currentColor);
      ring1Mat.opacity = 0.16 + pulse * 0.25;
      ring2Mat.color.copy(currentColor);
      ring2Mat.opacity = 0.11 + pulse * 0.22;

      rig.rotation.y += (pointer.x * 0.32 - rig.rotation.y) * dt * 2.5;
      rig.rotation.x += (-pointer.y * 0.22 - rig.rotation.x) * dt * 2.5;
      rig.scale.setScalar(1 + pulse * 0.08);

      outerCube.rotation.x = elapsed * 0.12 + 0.55;
      outerCube.rotation.y = elapsed * 0.16 + 0.78;
      innerCube.rotation.x = -elapsed * 0.22 + 0.3;
      innerCube.rotation.y = -elapsed * 0.26;
      innerCube.rotation.z = elapsed * 0.1;

      ring1.rotation.z = elapsed * 0.09;
      ring2.rotation.z = -elapsed * 0.07;

      satMeshes.forEach((mesh, i) => {
        const sat = SATELLITES[i];
        const angle = elapsed * sat.speed + sat.offset;
        mesh.position.set(
          Math.cos(angle) * sat.radius,
          Math.sin(angle) * sat.radius * sat.tilt,
          Math.sin(angle) * sat.radius * 0.65
        );
      });
    },
    dispose() {
      outerEdges.dispose();
      innerEdges.dispose();
      outerMat.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring1Mat.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      satMats.forEach((m) => m.dispose());
    },
  };
}
