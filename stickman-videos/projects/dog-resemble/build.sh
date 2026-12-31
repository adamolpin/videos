#!/bin/bash
# build src/videos/dog-resemble/dog-resemble.js from the shared V28 library + projects/dog-resemble/v31-shots.js
cd "$(dirname "$0")/../.."
S=src/videos/dog-your-person/dog-your-person.js; D=src/videos/dog-resemble
{ cat projects/dog-resemble/header.txt; sed -n 6,9p $S; echo; echo "export const FPS = 24;"; echo "export const SECONDS = 278.3;"; echo "export const PHOTOS = {};"; echo "export const IMG = {};"; sed -n 15,1122p $S; cat projects/dog-resemble/v31-shots.js; echo; sed -n 1315,1440p $S; } > $D/dog-resemble.js.tmp && mv $D/dog-resemble.js.tmp $D/dog-resemble.js
node tools/check.mjs 2>&1 | tail -1
