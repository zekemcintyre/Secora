import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// "angle" = WebGL via SwiftShader/ANGLE — required for Three.js when rendering headless.
Config.setChromiumOpenGlRenderer("angle");
Config.setConcurrency(1); // WebGL is heavy; raise if your machine has a strong GPU/CPU
