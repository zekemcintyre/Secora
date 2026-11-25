import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts are bundled in /public/fonts so renders work offline and are deterministic.
// Add more: drop a .woff2 into public/fonts and call loadFont again.
export const fontFamily = "Inter";

loadFont({
  family: fontFamily,
  url: staticFile("fonts/Inter-ExtraBold.woff2"),
  weight: "800",
});
