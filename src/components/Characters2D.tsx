import React, { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ShotState } from "../Root";

interface Characters2DProps {
  shot: ShotState;
  volume: number;
}

export const Characters2D: React.FC<Characters2DProps> = ({ shot, volume }) => {
  const tioGroup = useMemo(() => createTio(), []);
  const tiaGroup = useMemo(() => createTia(), []);

  useFrame(() => {
    // TIO animations
    if (shot.shotName === "hook_kitchen_open") {
      // Enters from left, walks to center
      const t = shot.progress;
      tioGroup.position.x = lerp(-5, -1, t);
      tioGroup.position.y = 0;
      tioGroup.position.z = -1;
      // Slight head bob while walking
      tioGroup.children[0].rotation.x = Math.sin(t * Math.PI * 8) * 0.05;
    } else if (shot.shotName === "but_cake_reveal") {
      // Reacts to cake - slight head turn
      tioGroup.position.set(-1, 0, -1);
      tioGroup.children[0].rotation.y = lerp(0, -0.2, shot.progress);
    } else if (shot.shotName === "then_kitchen_wilts") {
      // Cabisbaixo - head down, shoulders slump
      const p = shot.progress;
      tioGroup.children[0].rotation.x = lerp(-0.2, -0.4, p); // Head down
      tioGroup.position.y = lerp(0, -0.1, p); // Shoulders slump
      tioGroup.position.x = lerp(-1, -2, p); // Walks away
    } else if (shot.shotName === "empty_kitchen") {
      // Gone
      tioGroup.position.x = -6;
    } else if (shot.shotName === "tio_returns") {
      // Reappears at door
      const p = shot.progress;
      tioGroup.position.x = lerp(-6, -3, p);
      tioGroup.position.y = 0;
      tioGroup.children[0].rotation.x = 0; // Head up
    } else if (shot.shotName === "confrontation") {
      // At counter, talking
      tioGroup.position.set(-1.5, 0, -0.5);
      tioGroup.children[0].rotation.y = 0.3; // Looking at cake
    } else if (shot.shotName === "payoff_snap_reta") {
      // Final reaction - head tilt 3 degrees
      tioGroup.position.set(-1.5, 0, -0.5);
      tioGroup.children[0].rotation.x = shot.progress * 0.05; // Slight tilt
    } else {
      tioGroup.position.x = -6;
    }

    // TIA animations
    if (shot.shotName === "but_cake_reveal") {
      // At oven, pulling out cake
      tiaGroup.position.set(0.5, 0, -1.5);
      tiaGroup.children[0].rotation.x = Math.sin(shot.progress * Math.PI * 4) * 0.1;
    } else if (["you_see_cake_monument", "tia_alone"].includes(shot.shotName)) {
      // By the cake monument, using torch
      tiaGroup.position.set(0, 0, -1.2);
      tiaGroup.children[0].rotation.y = -0.2;
      // Torch animation
      const torch = tiaGroup.getObjectByName("torch");
      if (torch) torch.rotation.z = Math.sin(shot.progress * Math.PI * 6) * 0.1;
    } else if (shot.shotName === "tio_returns") {
      // Turns to look at door
      tiaGroup.children[0].rotation.y = lerp(-0.2, 0.5, shot.progress);
    } else if (shot.shotName === "confrontation") {
      // Looking at tio
      tiaGroup.children[0].rotation.y = 0.5;
    } else if (shot.shotName === "payoff_snap_reta") {
      // Shocked look
      tiaGroup.children[0].rotation.y = 0.5;
      tiaGroup.children[0].rotation.x = -0.1;
    } else {
      tiaGroup.position.x = 6;
    }

    // Mouth movement based on volume (simple)
    const mouthOpen = Math.min(volume * 5, 1);
    [tioGroup, tiaGroup].forEach((group) => {
      const head = group.children[0];
      const mouth = head.getObjectByName("mouth");
      if (mouth) mouth.scale.y = 0.5 + mouthOpen * 0.5;
    });
  });

  return (
    <>
      <primitive object={tioGroup} />
      <primitive object={tiaGroup} />
    </>
  );
};

function createTio(): THREE.Group {
  const group = new THREE.Group();
  group.name = "tio";

  // Body (shirt)
  const bodyGeo = new THREE.BoxGeometry(0.6, 0.8, 0.3);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true, roughness: 0.9 });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 0.4;
  group.add(body);

  // Head
  const headGeo = new THREE.BoxGeometry(0.4, 0.4, 0.4);
  const headMat = new THREE.MeshStandardMaterial({ color: 0xF5D0B0, flatShading: true, roughness: 0.9 });
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.y = 1.0;
  head.name = "head";
  group.add(head);

  // Mustache
  const mustacheGeo = new THREE.BoxGeometry(0.25, 0.05, 0.02);
  const mustacheMat = new THREE.MeshStandardMaterial({ color: 0x351f22, flatShading: true });
  const mustache = new THREE.Mesh(mustacheGeo, mustacheMat);
  mustache.position.set(0, 0.88, 0.21);
  head.add(mustache);

  // Mouth
  const mouthGeo = new THREE.BoxGeometry(0.15, 0.1, 0.02);
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x8B0000, flatShading: true });
  const mouth = new THREE.Mesh(mouthGeo, mouthMat);
  mouth.position.set(0, 0.8, 0.21);
  mouth.name = "mouth";
  head.add(mouth);

  // Eyes
  const eyeGeo = new THREE.BoxGeometry(0.06, 0.06, 0.02);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x351f22, flatShading: true });
  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  leftEye.position.set(-0.1, 1.02, 0.21);
  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  rightEye.position.set(0.1, 1.02, 0.21);
  head.add(leftEye);
  head.add(rightEye);

  // Neck (visible!)
  const neckGeo = new THREE.CylinderGeometry(0.1, 0.12, 0.15, 8);
  const neckMat = new THREE.MeshStandardMaterial({ color: 0xF5D0B0, flatShading: true, roughness: 0.9 });
  const neck = new THREE.Mesh(neckGeo, neckMat);
  neck.position.y = 0.72;
  group.add(neck);

  // Legs
  const legGeo = new THREE.BoxGeometry(0.12, 0.5, 0.12);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x4A4A4A, flatShading: true });
  const leftLeg = new THREE.Mesh(legGeo, legMat);
  leftLeg.position.set(-0.15, 0.25, 0);
  const rightLeg = new THREE.Mesh(legGeo, legMat);
  rightLeg.position.set(0.15, 0.25, 0);
  group.add(leftLeg);
  group.add(rightLeg);

  // Arms
  const armGeo = new THREE.BoxGeometry(0.1, 0.5, 0.1);
  const armMat = new THREE.MeshStandardMaterial({ color: 0xF5D0B0, flatShading: true });
  const leftArm = new THREE.Mesh(armGeo, armMat);
  leftArm.position.set(-0.35, 0.5, 0);
  const rightArm = new THREE.Mesh(armGeo, armMat);
  rightArm.position.set(0.35, 0.5, 0);
  group.add(leftArm);
  group.add(rightArm);

  return group;
}

function createTia(): THREE.Group {
  const group = new THREE.Group();
  group.name = "tia";

  // Body (apron dress)
  const bodyGeo = new THREE.BoxGeometry(0.55, 0.8, 0.3);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xE8A87C, flatShading: true, roughness: 0.9 });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 0.4;
  group.add(body);

  // Apron
  const apronGeo = new THREE.BoxGeometry(0.5, 0.6, 0.02);
  const apronMat = new THREE.MeshStandardMaterial({ color: 0xFFB6C1, flatShading: true, roughness: 0.9 });
  const apron = new THREE.Mesh(apronGeo, apronMat);
  apron.position.set(0, 0.3, 0.16);
  body.add(apron);

  // Head
  const headGeo = new THREE.BoxGeometry(0.38, 0.38, 0.38);
  const headMat = new THREE.MeshStandardMaterial({ color: 0xF5D0B0, flatShading: true, roughness: 0.9 });
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.y = 0.98;
  head.name = "head";
  group.add(head);

  // Hair
  const hairGeo = new THREE.BoxGeometry(0.4, 0.2, 0.4);
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x8B4513, flatShading: true, roughness: 0.9 });
  const hair = new THREE.Mesh(hairGeo, hairMat);
  hair.position.set(0, 1.18, 0);
  head.add(hair);

  // Mouth
  const mouthGeo = new THREE.BoxGeometry(0.12, 0.08, 0.02);
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x8B0000, flatShading: true });
  const mouth = new THREE.Mesh(mouthGeo, mouthMat);
  mouth.position.set(0, 0.88, 0.2);
  mouth.name = "mouth";
  head.add(mouth);

  // Eyes
  const eyeGeo = new THREE.BoxGeometry(0.05, 0.05, 0.02);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x351f22, flatShading: true });
  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  leftEye.position.set(-0.09, 1.0, 0.2);
  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  rightEye.position.set(0.09, 1.0, 0.2);
  head.add(leftEye);
  head.add(rightEye);

  // Neck (visible!)
  const neckGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.15, 8);
  const neckMat = new THREE.MeshStandardMaterial({ color: 0xF5D0B0, flatShading: true, roughness: 0.9 });
  const neck = new THREE.Mesh(neckGeo, neckMat);
  neck.position.y = 0.7;
  group.add(neck);

  // Torch (maçarico)
  const torchGeo = new THREE.CylinderGeometry(0.03, 0.02, 0.3, 8);
  const torchMat = new THREE.MeshStandardMaterial({ color: 0x351f22, flatShading: true, metalness: 0.8, roughness: 0.2 });
  const torch = new THREE.Mesh(torchGeo, torchMat);
  torch.position.set(0.3, 0.6, 0.1);
  torch.rotation.z = -Math.PI / 4;
  torch.name = "torch";
  group.add(torch);

  // Flame
  const flameGeo = new THREE.ConeGeometry(0.04, 0.15, 8);
  const flameMat = new THREE.MeshStandardMaterial({ color: 0xFF4500, flatShading: true, emissive: 0xFF4500, emissiveIntensity: 1 });
  const flame = new THREE.Mesh(flameGeo, flameMat);
  flame.position.set(0, 0.2, 0);
  torch.add(flame);

  // Legs
  const legGeo = new THREE.BoxGeometry(0.1, 0.45, 0.1);
  const legMat = new THREE.MeshStandardMaterial({ color: 0x4A4A4A, flatShading: true });
  const leftLeg = new THREE.Mesh(legGeo, legMat);
  leftLeg.position.set(-0.13, 0.22, 0);
  const rightLeg = new THREE.Mesh(legGeo, legMat);
  rightLeg.position.set(0.13, 0.22, 0);
  group.add(leftLeg);
  group.add(rightLeg);

  // Arms
  const armGeo = new THREE.BoxGeometry(0.09, 0.45, 0.09);
  const armMat = new THREE.MeshStandardMaterial({ color: 0xF5D0B0, flatShading: true });
  const leftArm = new THREE.Mesh(armGeo, armMat);
  leftArm.position.set(-0.32, 0.5, 0);
  const rightArm = new THREE.Mesh(armGeo, armMat);
  rightArm.position.set(0.32, 0.5, 0);
  group.add(leftArm);
  group.add(rightArm);

  return group;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
