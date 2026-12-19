import { useCurrentFrame, useAudioData } from "remotion";

export function useVoiceover() {
  const frame = useCurrentFrame();
  const fps = 30;
  const time = frame / fps;

  // Use remotion's useAudioData for waveform/volume if needed
  // For now, return a simple volume based on shot timing
  const { volume } = useAudioData("voiceover.mp3", {
    // Audio will be mixed in post via ffmpeg
    // This is just for visualization/debug
  });

  return {
    time,
    volume: volume ?? 0,
    duration: 45, // seconds
  };
}
