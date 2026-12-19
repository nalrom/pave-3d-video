import React, { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ShotState } from "../Root";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";

interface VaporTextProps {
  shot: ShotState;
}

export const VaporText: React.FC<VaporTextProps> = ({ shot }) => {
  const vaporGroup = useMemo(() => {
    const group = new THREE.Group();
    group.name = "vaporText";

    // Create "PAVÊ" text geometry using a simple approach (no external font)
    // We'll use a plane with texture or simple geometry
    const textGeo = new THREE.PlaneGeometry(2, 0.5);
    const textMat = new THREE.MeshStandardMaterial({
      color: 0x351f22,
      transparent: true,
      opacity: 0,
      emissive: 0x351f22,
      emissiveIntensity: 0.5,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const textMesh = new THREE.Mesh(textGeo, textMat);
    textMesh.position.set(0, 2.5, -0.5);
    textMesh.rotation.x = -Math.PI / 6;
    group.add(textMesh);

    // Particle system for steam
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1.5;
      positions[i * 3 + 1] = Math.random() * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
      sizes[i] = Math.random() * 0.1 + 0.05;
      alphas[i] = Math.random() * 0.5 + 0.2;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    particleGeo.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));

    const particleMat = new THREE.PointsMaterial({
      color: 0xFFFFFF,
      size: 0.08,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    particles.position.set(0, 2.5, -0.5);
    group.add(particles);

    return group;
  }, []);

  useFrame((_, delta) => {
    const textMesh = vaporGroup.children[0] as THREE.Mesh;
    const particles = vaporGroup.children[1] as THREE.Points;
    const positions = particles.geometry.attributes.position.array as Float32Array;

    if (shot.shotName === "hook_kitchen_open") {
      // Fade in during first 30% of shot
      if (shot.progress < 0.3) {
        const opacity = shot.progress / 0.3;
        textMesh.material.opacity = opacity;
        particles.material.opacity = opacity * 0.8;
      } else {
        textMesh.material.opacity = 1;
        particles.material.opacity = 0.8;
      }

      // Steam rises
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3 + 1] += delta * 0.5;
        if (positions[i * 3 + 1] > 2.5) {
          positions[i * 3 + 1] = 0;
          positions[i * 3] = (Math.random() - 0.5) * 1.5;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;
    } else if (shot.shotName === "but_cake_reveal") {
      // Dissolve - fade out and scatter
      const dissolveProgress = shot.progress;
      textMesh.material.opacity = 1 - dissolveProgress;
      particles.material.opacity = 0.8 * (1 - dissolveProgress);

      // Particles scatter outward
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3] += (Math.random() - 0.5) * 0.1 * dissolveProgress;
        positions[i * 3 + 1] += delta * 0.3 + dissolveProgress * 0.5;
        positions[i * 3 + 2] += (Math.random() - 0.5) * 0.1 * dissolveProgress;
      }
      particles.geometry.attributes.position.needsUpdate = true;
    } else {
      textMesh.material.opacity = 0;
      particles.material.opacity = 0;
    }
  });

  return <primitive object={vaporGroup} />;
};
