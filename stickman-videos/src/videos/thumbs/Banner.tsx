import React from "react";
import { loadFont } from "@remotion/google-fonts/OpenSans";
// @ts-expect-error plain JS module (canvas kit)
import { draw } from "./banner.js";
import { CanvasStage } from "../../kit/stage";
loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] });
export const Banner: React.FC = () => <CanvasStage draw={draw} fonts={['700 20px "Open Sans"', '800 20px "Open Sans"']} />;
