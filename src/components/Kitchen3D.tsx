import React, { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ShotState } from "../Root";
import { createKitchenModels } from "../models/kitchen";

// House style palette
const PALETTE = {
  cream: 0xF5E6D3,
  terracotta: 0xC66B4D,
  sage: 0x8A9A8A,
  darkWood: 0x5D4037,
  metal: 0x9E9E9E,
  ink: 0x351f22,
};

interface Kitchen3DProps {
  shot: ShotState;
}

export const Kitchen3D: React.FC<Kitchen3DProps> = ({ shot }) => {
  const models = useMemo(() => createKitchenModels(), []);

  // Animation: kitchen "wilts" in shot 3 (then_kitchen_wilts)
  useFrame(() => {
    if (shot.shotName === "then_kitchen_wilts") {
      const wiltProgress = shot.progress;
      // Cabinets lower by 10cm
      models.upperCabinets.forEach((cab, i) => {
        cab.position.y = lerp(2.2, 2.1, wiltProgress);
      });
      // Light dims
      models.ambientLight.intensity = lerp(0.6, 0.3, wiltProgress);
      models.spotLight.intensity = lerp(1.2, 0.5, wiltProgress);
      // Colors desaturate (handled in shader via uniform)
      models.desaturateFactor = wiltProgress;
    } else if (shot.shotName === "empty_kitchen") {
      // Hold wilted state
      models.upperCabinets.forEach((cab) => { cab.position.y = 2.1; });
      models.ambientLight.intensity = 0.3;
      models.spotLight.intensity = 0.5;
      models.desaturateFactor = 1;
    } else {
      // Reset
      models.upperCabinets.forEach((cab, i) => { cab.position.y = 2.2; });
      models.ambientLight.intensity = 0.6;
      models.spotLight.intensity = 1.2;
      models.desaturateFactor = 0;
    }
  });

  return (
    <group>
      {/* Floor */}
      <mesh
        geometry={models.floor.geometry}
        material={models.floor.material}
        position={models.floor.position}
        receiveShadow
      />
      {/* Back wall */}
      <mesh
        geometry={models.backWall.geometry}
        material={models.backWall.material}
        position={models.backWall.position}
      />
      {/* Side walls */}
      {models.sideWalls.map((wall, i) => (
        <mesh
          key={i}
          geometry={wall.geometry}
          material={wall.material}
          position={wall.position}
        />
      ))}
      {/* Window */}
      <mesh
        geometry={models.window.geometry}
        material={models.window.material}
        position={models.window.position}
      />
      {/* Counter */}
      <mesh
        geometry={models.counter.geometry}
        material={models.counter.material}
        position={models.counter.position}
        receiveShadow
      />
      {/* Lower cabinets */}
      {models.lowerCabinets.map((cab, i) => (
        <mesh
          key={i}
          geometry={cab.geometry}
          material={cab.material}
          position={cab.position}
          castShadow
          receiveShadow
        />
      ))}
      {/* Upper cabinets */}
      {models.upperCabinets.map((cab, i) => (
        <mesh
          key={i}
          geometry={cab.geometry}
          material={cab.material}
          position={cab.position}
          castShadow
          receiveShadow
        />
      ))}
      {/* Oven */}
      <mesh
        geometry={models.oven.geometry}
        material={models.oven.material}
        position={models.oven.position}
        castShadow
        receiveShadow
      />
      {/* Oven door (opens in shot 1) */}
      <mesh
        geometry={models.ovenDoor.geometry}
        material={models.ovenDoor.material}
        position={
          shot.shotName === "hook_kitchen_open" && shot.progress > 0.3
            ? new THREE.Vector3(models.ovenDoor.position.x, models.ovenDoor.position.y, models.ovenDoor.position.z + 0.5)
            : models.ovenDoor.position
        }
        rotation={
          shot.shotName === "hook_kitchen_open" && shot.progress > 0.3
            ? new THREE.Euler(0, -Math.PI / 2, 0)
            : models.ovenDoor.rotation
        }
        castShadow
      />
      {/* Fridge */}
      <mesh
        geometry={models.fridge.geometry}
        material={models.fridge.material}
        position={models.fridge.position}
        castShadow
        receiveShadow
      />
      {/* Pendant lights */}
      {models.pendantLights.map((light, i) => (
        <mesh
          key={i}
          geometry={light.geometry}
          material={light.material}
          position={light.position}
        />
      ))}
      {/* Ambient light */}
      <ambientLight intensity={models.ambientLight.intensity} color={PALETTE.cream} />
      {/* Spot light from window */}
      <spotLight
        intensity={models.spotLight.intensity}
        color={PALETTE.cream}
        position={models.spotLight.position}
        target={models.spotLight.target}
        angle={Math.PI / 4}
        penumbra={0.3}
        decay={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
    </group>
  );
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
