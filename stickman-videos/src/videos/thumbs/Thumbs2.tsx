// Thumbs2 — thumbnail v2 for videos 1–5 (one per frame). Export: node tools/stills.mjs Thumbs2 <dir> 0 1 2 3 4
import React from "react";
import { loadFont } from "@remotion/google-fonts/OpenSans";
// @ts-expect-error plain JS module (canvas kit)
import { draw, FPS as F, FRAMES as N } from "./thumbs2.js";
import { CanvasStage } from "../../kit/stage";
loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] });
export const FPS: number = F;
export const FRAMES: number = N;
export const Thumbs2: React.FC = () => <CanvasStage draw={draw} fonts={['700 20px "Open Sans"', '800 20px "Open Sans"']} />;
