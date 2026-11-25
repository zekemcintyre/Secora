import { fontFamily } from "./fonts";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";


export const TitleCard: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const y = interpolate(spring({ frame, fps }), [0, 1], [60, 0]);
  const opacity = interpolate(frame, [0, 10, durationInFrames - 12, durationInFrames], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: "8%" }}>
      <h1 style={{ fontFamily, fontSize: 110, color: "white", margin: 0, opacity, transform: `translateY(${y}px)`, textShadow: "0 8px 30px rgba(0,0,0,.6)", textAlign: "center" }}>
        {title}
      </h1>
    </AbsoluteFill>
  );
};
