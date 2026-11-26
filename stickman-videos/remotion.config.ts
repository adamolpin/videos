import { Config } from "@remotion/cli/config";

// Remotion Studio / CLI defaults (tools/render.mjs sets its own options)
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// Cloud sessions: use a preinstalled Chromium when REMOTION_BROWSER_EXECUTABLE is set (unset on a normal computer)
if (process.env.REMOTION_BROWSER_EXECUTABLE) Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
