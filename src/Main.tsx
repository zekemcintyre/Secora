import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import { Scene3D } from "./scenes/Scene3D";
import { Captions } from "./Captions";
import { TitleCard } from "./TitleCard";

export const mainSchema = z.object({
  title: z.string(),
  color: zColor(),
  /** File name inside /public, e.g. "music.mp3". Leave empty for no audio. */
  audioSrc: z.string(),
});

export const Main: React.FC<z.infer<typeof mainSchema>> = ({ title, color, audioSrc }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0d17" }}>
      {/* Layer 1: Three.js scene */}
      <Scene3D color={color} />

      {/* Layer 2: title overlay for the first 2.5 seconds */}
      <Sequence durationInFrames={75}>
        <TitleCard title={title} />
      </Sequence>

      {/* Layer 3: captions (from public/captions.json) */}
      <Captions />

      {/* Audio: drop a file in /public and pass its name as audioSrc */}
      {audioSrc ? <Audio src={staticFile(audioSrc)} volume={0.8} /> : null}
    </AbsoluteFill>
  );
};
