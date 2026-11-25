# Secora Videos — 3D animation with Three.js + Remotion

| Tool | Role |
|---|---|
| **Three.js** + `@react-three/fiber` + `@react-three/drei` | 3D scenes, meshes, lights, cameras, GLTF models |
| **Remotion** + `@remotion/three` | Timeline, animation clock, rendering to MP4 |
| `@remotion/captions` | TikTok-style word-by-word captions |
| `<Audio>` from `remotion` + `@remotion/media-utils` | Music / voice-over / audio-reactive visuals |
| `@remotion/fonts` | Fonts bundled from `public/fonts` (works offline) |

## Requirements
- Node.js 18+ (20/22 recommended)
- Remotion downloads its own headless Chrome and ships ffmpeg automatically on first render.

## Commands
```bash
npm install          # first time only
npm run dev          # open Remotion Studio (live preview + timeline) at http://localhost:3000
npm run render       # render the "Main" composition -> out/video.mp4
npx remotion render Vertical out/vertical.mp4   # 9:16 version for Reels/Shorts
npm run still        # export a thumbnail PNG
```

## Project layout
```
src/
  index.ts          registers the root
  Root.tsx          compositions (Main 1920x1080, Vertical 1080x1920)
  Main.tsx          stacks the layers: 3D scene -> title -> captions -> audio
  scenes/Scene3D.tsx  the Three.js scene (edit this!)
  TitleCard.tsx     animated title overlay
  Captions.tsx      word-highlighted captions from public/captions.json
  fonts.ts          local font loading
public/
  captions.json     caption timings (ms)
  fonts/            .woff2 fonts
  (put music.mp3, models .glb, textures here)
```

## The one rule for 3D in Remotion
Drive **all** motion from `useCurrentFrame()` — never `useFrame()`, `THREE.Clock`, or `Math.random()`.
Remotion renders frames out of order and in parallel; frame-based math makes every frame reproducible.

## Adding audio
Put `music.mp3` in `public/`, then set the `audioSrc` prop to `"music.mp3"` (in Studio's props panel or `Root.tsx` defaultProps).

## Captions
Edit `public/captions.json` (each word has `startMs`/`endMs`). To auto-generate from a voice-over,
use `@remotion/install-whisper-cpp` (local Whisper) or `@remotion/openai-whisper` and convert to this format.

## 3D models
Put a `.glb` in `public/` and load it with drei:
```tsx
import { useGLTF } from "@react-three/drei";
import { staticFile } from "remotion";
const { scene } = useGLTF(staticFile("robot.glb"));
return <primitive object={scene} rotation={[0, frame * 0.02, 0]} />;
```
