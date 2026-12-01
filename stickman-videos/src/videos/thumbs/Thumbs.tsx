// Thumbs — YouTube thumbnails for videos 1–4 (one per frame). Export: node tools/stills.mjs Thumbs out/thumbs 0 1 2 3
import React from "react";
import { loadFont } from "@remotion/google-fonts/OpenSans";
// @ts-expect-error plain JS module (canvas kit)
import { draw, FPS as F, FRAMES as N } from "./thumbs.js";
import { CanvasStage } from "../../kit/stage";

loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] });
const FONTS = ['700 20px "Open Sans"', '800 20px "Open Sans"'];
export const FPS: number = F;
export const FRAMES: number = N;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const Thumbs: React.FC = () => <CanvasStage draw={draw} fonts={FONTS} />;
