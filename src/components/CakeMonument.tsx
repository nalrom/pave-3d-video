import React, { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ShotState } from "../Root";
import { createCakeGeometry, createRetaGeometry } from "../models/cake";

interface CakeMonumentProps {
  shot: ShotState;
}

export const CakeMonument: React.FC<CakeMonumentProps> = ({ shot }) => {
  const cakeGroup = useMemo(() => new THREE.Group(), []);
  const cakeMesh = useMemo(() => {
    const geom = createCakeGeometry();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xF5E6D3,
      roughness: 0.85,
      metalness: 0.05,
      flatShading: true,
    });
    return new THREE.Mesh(geom, mat);
  }, []);

  const retaMesh = useMemo(() => {
    const geom = createRetaGeometry();
    const mat = new THREE.MeshStandardMaterial({
      color: 0x351f22, // Ink color
      roughness: 0.2,
      metalness: 0.8,
      flatShading: true,
    });
    return new THREE.Mesh(geom, mat);
  }, []);

  cakeGroup.add(cakeMesh);
  cakeGroup.add(retaMesh);
  retaMesh.visible = false;
  retaMesh.scale.set(0.001, 0.001, 0.001);

  // Position cake on counter
  cakeGroup.position.set(0, 1.4, -1.5);

  useFrame(() => {
    // Shot 5-8: Cake grows into monument
    if (["you_see_cake_monument", "tia_alone", "tio_returns", "confrontation"].includes(shot.shotName)) {
      cakeMesh.visible = true;
      
      // Pulse animation
      const pulseScale = 1 + Math.sin(shot.progress * Math.PI * 4) * 0.05;
      cakeMesh.scale.setScalar(pulseScale);
      
      // Grow from single tier to 3 tiers over shot 5
      if (shot.shotName === "you_see_cake_monument") {
        const growProgress = shot.progress;
        cakeMesh.scale.y = lerp(0.3, 1.5, growProgress);
      }
    }

    // Shot 9: SNAP to reta (straight line)
    if (shot.shotName === "payoff_snap_reta") {
      const snapProgress = shot.progress;
      
      if (snapProgress < 0.1) {
        // Hold cake for first 10% of shot
        cakeMesh.visible = true;
        retaMesh.visible = false;
      } else if (snapProgress < 0.15) {
        // SNAP transition (5% of shot = ~0.75s)
        const snapT = (snapProgress - 0.1) / 0.05;
        cakeMesh.scale.setScalar(lerp(1, 0.001, snapT * snapT)); // Ease out quad
        retaMesh.scale.setScalar(lerp(0.001, 1, snapT * snapT)); // Ease out quad
        cakeMesh.visible = true;
        retaMesh.visible = true;
      } else {
        // Reta fully visible, pulsing on final word
        cakeMesh.visible = false;
        retaMesh.visible = true;
        const pulse = 1 + Math.sin((snapProgress - 0.15) * Math.PI * 8) * 0.1;
        retaMesh.scale.set(1, pulse, 1);
        
        // Rotate to face camera perfectly
        retaMesh.rotation.y = 0;
      }
    } else {
      // Reset
      cakeMesh.scale.set(1, 1, 1);
      retaMesh.scale.set(0.001, 0.001, 0.001);
      retaMesh.visible = false;
    }
  });

  return <primitive object={cakeGroup} />;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
