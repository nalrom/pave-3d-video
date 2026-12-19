import React, { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ShotState, SHOTS } from "../Root";

// Cubic-bezier easing: (0.25, 0.46, 0.45, 0.94) - smooth camera moves
const ease = (t: number): number => {
  const x0 = 0.25, y0 = 0.46, x1 = 0.45, y1 = 0.94;
  // Cubic bezier approximation
  const u = 1 - t;
  return 3 * u * u * t * y0 + 3 * u * t * t * y1 + t * t * t;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpVec = (a: THREE.Vector3, b: THREE.Vector3, t: number) =>
  new THREE.Vector3().lerpVectors(a, b, t);

interface CameraRigProps {
  shot: ShotState;
}

export const CameraRig: React.FC<CameraRigProps> = ({ shot }) => {
  const { camera } = useThree();

  // Camera positions per shot (x, y, z) and lookAt targets
  const shotCameraData = useMemo(() => ({
    hook_kitchen_open: {
      startPos: new THREE.Vector3(-4, 1.5, 8),
      endPos: new THREE.Vector3(-2, 1.2, 5),
      lookAt: new THREE.Vector3(0, 1, 0),
    },
    but_cake_reveal: {
      startPos: new THREE.Vector3(-2, 1.2, 5),
      endPos: new THREE.Vector3(-1, 1.5, 4),
      lookAt: new THREE.Vector3(0, 1.2, 0),
    },
    then_kitchen_wilts: {
      startPos: new THREE.Vector3(-1, 1.5, 4),
      endPos: new THREE.Vector3(-1.5, 1.3, 4.5),
      lookAt: new THREE.Vector3(0, 1, -0.5),
    },
    empty_kitchen: {
      startPos: new THREE.Vector3(-1.5, 1.3, 4.5),
      endPos: new THREE.Vector3(-2, 1, 5),
      lookAt: new THREE.Vector3(0, 0.8, 0),
    },
    you_see_cake_monument: {
      startPos: new THREE.Vector3(0, 0.5, 6),
      endPos: new THREE.Vector3(0, 3, 4),
      lookAt: new THREE.Vector3(0, 2.5, 0),
    },
    tia_alone: {
      startPos: new THREE.Vector3(0, 3, 4),
      endPos: new THREE.Vector3(-1, 2.5, 3.5),
      lookAt: new THREE.Vector3(0, 2, 0),
    },
    tio_returns: {
      startPos: new THREE.Vector3(-1, 2.5, 3.5),
      endPos: new THREE.Vector3(-3, 1.5, 2),
      lookAt: new THREE.Vector3(0, 1.5, 0),
    },
    confrontation: {
      startPos: new THREE.Vector3(-3, 1.5, 2),
      endPos: new THREE.Vector3(0, 1.5, 1.5),
      lookAt: new THREE.Vector3(0, 1.8, 0),
    },
    payoff_snap_reta: {
      startPos: new THREE.Vector3(0, 1.5, 1.5),
      endPos: new THREE.Vector3(0, 1.7, 0.3),
      lookAt: new THREE.Vector3(0, 1.7, 0),
    },
  }), []);

  useFrame(() => {
    const data = shotCameraData[shot.shotName];
    if (!data) return;

    const easedProgress = ease(shot.progress);

    // Smooth position interpolation
    const pos = lerpVec(data.startPos, data.endPos, easedProgress);
    camera.position.copy(pos);

    // Smooth lookAt interpolation
    const target = data.lookAt;
    camera.lookAt(target);
  });

  return null;
};
