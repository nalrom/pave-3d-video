import React, { useMemo } from "react";
import { useCurrentFrame, useAudioData, interpolate, spring } from "remotion";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Kitchen3D } from "./components/Kitchen3D";
import { CakeMonument } from "./components/CakeMonument";
import { CameraRig } from "./components/CameraRig";
import { Characters2D } from "./components/Characters2D";
import { VaporText } from "./components/VaporText";
import { InkOutlinePost } from "./components/InkOutlinePost";
import { useVoiceover } from "./audio/useVoiceover";

// Shot timing (frames @ 30fps)
const SHOTS = [
  { id: 1, start: 0, end: 90, name: "hook_kitchen_open" },      // 0-3s
  { id: 2, start: 90, end: 240, name: "but_cake_reveal" },      // 3-8s
  { id: 3, start: 240, end: 360, name: "then_kitchen_wilts" },  // 8-12s
  { id: 4, start: 360, end: 450, name: "empty_kitchen" },       // 12-15s
  { id: 5, start: 450, end: 630, name: "you_see_cake_monument" }, // 15-21s
  { id: 6, start: 630, end: 750, name: "tia_alone" },           // 21-25s
  { id: 7, start: 750, end: 840, name: "tio_returns" },         // 25-28s
  { id: 8, start: 840, end: 1020, name: "confrontation" },      // 28-34s
  { id: 9, start: 1020, end: 1350, name: "payoff_snap_reta" },  // 34-45s
] as const;

type ShotId = typeof SHOTS[number]["id"];
type ShotName = typeof SHOTS[number]["name"];

interface ShotState {
  currentShot: ShotId;
  progress: number; // 0-1 within current shot
  shotName: ShotName;
}

export const Root: React.FC = () => {
  const frame = useCurrentFrame();
  const { volume } = useVoiceover();
  const shotState = useMemo<ShotState>(() => {
    let currentShot: ShotId = 1;
    let progress = 0;
    let shotName: ShotName = "hook_kitchen_open";
    for (const shot of SHOTS) {
      if (frame >= shot.start && frame < shot.end) {
        currentShot = shot.id;
        progress = (frame - shot.start) / (shot.end - shot.start);
        shotName = shot.name;
        break;
      } else if (frame >= shot.end) {
        currentShot = shot.id;
        progress = 1;
        shotName = shot.name;
      }
    }
    return { currentShot, progress, shotName };
  }, [frame]);

  return (
    <Canvas
      camera={{ position: [0, 0, 0], fov: 45 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      style={{ width: "100%", height: "100%", touchAction: "none" }}
    >
      <CameraRig shot={shotState} />
      <Kitchen3D shot={shotState} />
      <CakeMonument shot={shotState} />
      <Characters2D shot={shotState} volume={volume} />
      <VaporText shot={shotState} />
      <InkOutlinePost />
      <Html
        transform
        wrapperClass="voiceover-debug"
        style={{
          position: "fixed",
          bottom: 20,
          left: 20,
          right: 20,
          color: "#351f22",
          fontSize: 14,
          fontFamily: "monospace",
          pointerEvents: "none",
          zIndex: 1000,
        }}
      >
        <div>Shot: {shotState.shotName} ({shotState.currentShot})</div>
        <div>Frame: {frame} | Progress: {(shotState.progress * 100).toFixed(1)}%</div>
        <div>Volume: {volume.toFixed(3)}</div>
      </Html>
    </Canvas>
  );
};
