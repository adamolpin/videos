// Root.tsx — every composition of this kit. tools/new-video.mjs adds each new video between the @videos markers
// (keep the markers). One broken file breaks EVERY render — run `node tools/check.mjs` after each change.
// (src/examples/antarctica.js is a reference only and isn't registered: its voiceover and photos aren't shipped.)
import React from "react";
import { Composition, Folder } from "remotion";
import * as DS from "./demos/DemoStickman";
import * as XF from "./examples/ExampleFly";
// @videos-imports

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Demos">
      <Composition id="DemoStickman" component={DS.DemoStickman} durationInFrames={DS.FRAMES} fps={DS.FPS} width={DS.WIDTH} height={DS.HEIGHT} />
    </Folder>
    <Folder name="Examples">
      <Composition id="ExampleFly" component={XF.ExampleFly} durationInFrames={XF.FRAMES} fps={XF.FPS} width={XF.WIDTH} height={XF.HEIGHT} />
    </Folder>
    <Folder name="Videos">
      {/* @videos-compositions */}
    </Folder>
  </>
);
