#!/bin/bash
cd "$(dirname "$0")/../.."
S=src/videos/dog-your-person/dog-your-person.js; D=src/videos/dog-sad
{ cat projects/dog-sad/header.txt; sed -n 6,9p $S; echo; echo "export const FPS = 24;"; echo "export const SECONDS = 300.5;"; echo "export const PHOTOS = {};"; echo "export const IMG = {};"; sed -n 15,1122p $S; cat projects/dog-stop/v31-helpers.js projects/dog-stop/v32-helpers.js projects/dog-sad/v33-helpers.js projects/dog-sad/v33-shots.js; echo; sed -n 1315,1440p $S; } > $D/dog-sad.js.tmp && mv $D/dog-sad.js.tmp $D/dog-sad.js
node tools/check.mjs 2>&1 | tail -1
