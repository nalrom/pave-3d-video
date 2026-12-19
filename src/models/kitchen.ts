import * as THREE from "three";
import { PALETTE } from "../components/Kitchen3D";

interface KitchenModels {
  floor: { geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 };
  backWall: { geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 };
  sideWalls: Array<{ geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 }>;
  window: { geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 };
  counter: { geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 };
  lowerCabinets: Array<{ geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 }>;
  upperCabinets: Array<{ geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 }>;
  oven: { geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 };
  ovenDoor: { geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3; rotation: THREE.Euler };
  fridge: { geometry: THREE.BoxGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 };
  pendantLights: Array<{ geometry: THREE.CylinderGeometry; material: THREE.MeshStandardMaterial; position: THREE.Vector3 }>;
  ambientLight: { intensity: number };
  spotLight: { intensity: number; position: THREE.Vector3; target: THREE.Vector3 };
  desaturateFactor: number;
}

function createMaterial(color: number, roughness = 0.8, metalness = 0.1): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: true,
  });
}

export function createKitchenModels(): KitchenModels {
  const models: KitchenModels = {
    floor: {
      geometry: new THREE.BoxGeometry(12, 0.1, 8),
      material: createMaterial(PALETTE.darkWood, 0.9, 0),
      position: new THREE.Vector3(0, -0.05, 0),
    },
    backWall: {
      geometry: new THREE.BoxGeometry(12, 6, 0.1),
      material: createMaterial(PALETTE.cream, 0.95, 0),
      position: new THREE.Vector3(0, 2.5, -4),
    },
    sideWalls: [
      {
        geometry: new THREE.BoxGeometry(0.1, 6, 8),
        material: createMaterial(PALETTE.cream, 0.95, 0),
        position: new THREE.Vector3(-6, 2.5, 0),
      },
      {
        geometry: new THREE.BoxGeometry(0.1, 6, 8),
        material: createMaterial(PALETTE.cream, 0.95, 0),
        position: new THREE.Vector3(6, 2.5, 0),
      },
    ],
    window: {
      geometry: new THREE.BoxGeometry(3, 2, 0.05),
      material: createMaterial(0x87CEEB, 0.1, 0.8), // Sky blue glass
      position: new THREE.Vector3(0, 3.5, -3.95),
    },
    counter: {
      geometry: new THREE.BoxGeometry(8, 0.9, 1.2),
      material: createMaterial(PALETTE.darkWood, 0.7, 0),
      position: new THREE.Vector3(0, 0.45, -1.5),
    },
    lowerCabinets: [
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 1), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(-4.5, 0.4, -1.5) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 1), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(-2.5, 0.4, -1.5) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 1), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(-0.5, 0.4, -1.5) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 1), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(1.5, 0.4, -1.5) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 1), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(3.5, 0.4, -1.5) },
    ],
    upperCabinets: [
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 0.5), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(-4.5, 2.2, -1.75) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 0.5), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(-2.5, 2.2, -1.75) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 0.5), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(-0.5, 2.2, -1.75) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 0.5), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(1.5, 2.2, -1.75) },
      { geometry: new THREE.BoxGeometry(1.5, 0.8, 0.5), material: createMaterial(PALETTE.terracotta), position: new THREE.Vector3(3.5, 2.2, -1.75) },
    ],
    oven: {
      geometry: new THREE.BoxGeometry(1.2, 1.5, 1.1),
      material: createMaterial(PALETTE.metal, 0.3, 0.7),
      position: new THREE.Vector3(-3, 0.75, -1.5),
    },
    ovenDoor: {
      geometry: new THREE.BoxGeometry(1.15, 1.45, 0.05),
      material: createMaterial(PALETTE.metal, 0.2, 0.8),
      position: new THREE.Vector3(-3, 0.75, -0.95),
      rotation: new THREE.Euler(0, 0, 0),
    },
    fridge: {
      geometry: new THREE.BoxGeometry(1.3, 2.5, 1.2),
      material: createMaterial(PALETTE.metal, 0.4, 0.6),
      position: new THREE.Vector3(4.5, 1.25, -1.5),
    },
    pendantLights: [
      { geometry: new THREE.CylinderGeometry(0.15, 0.1, 0.4, 8), material: createMaterial(PALETTE.ink, 0.5, 0.2), position: new THREE.Vector3(-2, 3.5, -2) },
      { geometry: new THREE.CylinderGeometry(0.15, 0.1, 0.4, 8), material: createMaterial(PALETTE.ink, 0.5, 0.2), position: new THREE.Vector3(0, 3.5, -2) },
      { geometry: new THREE.CylinderGeometry(0.15, 0.1, 0.4, 8), material: createMaterial(PALETTE.ink, 0.5, 0.2), position: new THREE.Vector3(2, 3.5, -2) },
    ],
    ambientLight: { intensity: 0.6 },
    spotLight: { intensity: 1.2, position: new THREE.Vector3(0, 5, -3), target: new THREE.Vector3(0, 1, 0) },
    desaturateFactor: 0,
  };

  return models;
}
