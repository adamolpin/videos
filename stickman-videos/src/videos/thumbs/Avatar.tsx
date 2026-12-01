import React from "react";
import { loadFont } from "@remotion/google-fonts/OpenSans";
// @ts-expect-error plain JS module (canvas kit)
import { draw } from "./avatar.js";
import { CanvasStage } from "../../kit/stage";
loadFont("normal", { weights: ["800"], subsets: ["latin"] });
export const Avatar: React.FC = () => <CanvasStage draw={draw} fonts={['800 20px "Open Sans"']} />;
