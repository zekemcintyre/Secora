import { Composition } from "remotion";
import { Main, mainSchema } from "./Main";

export const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Landscape 1080p */}
      <Composition
        id="Main"
        component={Main}
        durationInFrames={FPS * 8}
        fps={FPS}
        width={1920}
        height={1080}
        schema={mainSchema}
        defaultProps={{ title: "Hello 3D World", color: "#4f8cff", audioSrc: "" }}
      />
      {/* Vertical 9:16 for Reels / Shorts / TikTok */}
      <Composition
        id="Vertical"
        component={Main}
        durationInFrames={FPS * 8}
        fps={FPS}
        width={1080}
        height={1920}
        schema={mainSchema}
        defaultProps={{ title: "Hello 3D World", color: "#ff5f8f", audioSrc: "" }}
      />
    </>
  );
};
