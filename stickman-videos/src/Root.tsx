// Root.tsx — every composition of this kit. tools/new-video.mjs adds each new video between the @videos markers
// (keep the markers). One broken file breaks EVERY render — run `node tools/check.mjs` after each change.
// (src/examples/antarctica.js is a reference only and isn't registered: its voiceover and photos aren't shipped.)
import React from "react";
import { Composition, Folder } from "remotion";
import * as DS from "./demos/DemoStickman";
import * as XF from "./examples/ExampleFly";
import * as V_dog_leave_house from "./videos/dog-leave-house/DogLeaveHouse";
import * as V_dog_walks from "./videos/dog-walks/DogWalks";
import * as V_dog_talk from "./videos/dog-talk/DogTalk";
import * as TH from "./videos/thumbs/Thumbs";
import * as V_dog_bed from "./videos/dog-bed/DogBed";
import * as SHORTS from "./videos/shorts/Shorts";
import { Avatar } from "./videos/thumbs/Avatar";
import { Banner } from "./videos/thumbs/Banner";
import * as TH2 from "./videos/thumbs/Thumbs2";
import * as V_dog_favorite from "./videos/dog-favorite/DogFavorite";
import * as V_dog_follows from "./videos/dog-follows/DogFollows";
import * as V_dog_licks from "./videos/dog-licks/DogLicks";
import * as V_dog_paw from "./videos/dog-paw/DogPaw";
import * as V_dog_five_things from "./videos/dog-five-things/DogFiveThings";
import * as V_dog_stare from "./videos/dog-stare/DogStare";
import * as V_dog_tilt from "./videos/dog-tilt/DogTilt";
import * as V_dog_sleep from "./videos/dog-sleep/DogSleep";
import * as V_dog_love from "./videos/dog-love/DogLove";
import * as V_dog_gaze from "./videos/dog-gaze/DogGaze";
import * as V_dog_toys from "./videos/dog-toys/DogToys";
import * as V_dog_stretch from "./videos/dog-stretch/DogStretch";
import * as V_dog_zoomies from "./videos/dog-zoomies/DogZoomies";
import * as V_dog_climbs from "./videos/dog-climbs/DogClimbs";
import * as V_dog_belly from "./videos/dog-belly/DogBelly";
import * as V_dog_yawn from "./videos/dog-yawn/DogYawn";
import * as V_dog_bathroom from "./videos/dog-bathroom/DogBathroom";
import * as V_dog_lean from "./videos/dog-lean/DogLean";
import * as V_dog_mistakes from "./videos/dog-mistakes/DogMistakes";
import * as V_dog_unhappy from "./videos/dog-unhappy/DogUnhappy";
import * as V_dog_trust from "./videos/dog-trust/DogTrust";
import * as V_dog_signs from "./videos/dog-signs/DogSigns";
import * as V_dog_sleep_spots from "./videos/dog-sleep-spots/DogSleepSpots";
import * as V_dog_your_person from "./videos/dog-your-person/DogYourPerson";
import * as V_dog_jealous from "./videos/dog-jealous/DogJealous";
import * as V_dog_tail from "./videos/dog-tail/DogTail";
import * as V_dog_resemble from "./videos/dog-resemble/DogResemble";
import * as V_dog_sad from "./videos/dog-sad/DogSad";
import * as V_dog_older from "./videos/dog-older/DogOlder";
import * as V_dog_door from "./videos/dog-door/DogDoor";
import * as V_dog_stop from "./videos/dog-stop/DogStop";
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
      <Composition id="DogLeaveHouse" component={V_dog_leave_house.DogLeaveHouse} durationInFrames={V_dog_leave_house.FRAMES} fps={V_dog_leave_house.FPS} width={V_dog_leave_house.WIDTH} height={V_dog_leave_house.HEIGHT} />
      <Composition id="DogWalks" component={V_dog_walks.DogWalks} durationInFrames={V_dog_walks.FRAMES} fps={V_dog_walks.FPS} width={V_dog_walks.WIDTH} height={V_dog_walks.HEIGHT} />
      <Composition id="DogTalk" component={V_dog_talk.DogTalk} durationInFrames={V_dog_talk.FRAMES} fps={V_dog_talk.FPS} width={V_dog_talk.WIDTH} height={V_dog_talk.HEIGHT} />
      <Composition id="Thumbs" component={TH.Thumbs} durationInFrames={TH.FRAMES} fps={TH.FPS} width={TH.WIDTH} height={TH.HEIGHT} />
      <Composition id="DogBed" component={V_dog_bed.DogBed} durationInFrames={V_dog_bed.FRAMES} fps={V_dog_bed.FPS} width={V_dog_bed.WIDTH} height={V_dog_bed.HEIGHT} />
      <Composition id="Avatar" component={Avatar} durationInFrames={3} fps={24} width={800} height={800} />
      <Composition id="Banner" component={Banner} durationInFrames={2} fps={24} width={2560} height={1440} />
      <Composition id="Thumbs2" component={TH2.Thumbs2} durationInFrames={TH2.FRAMES} fps={TH2.FPS} width={1920} height={1080} />
      <Composition id="DogFavorite" component={V_dog_favorite.DogFavorite} durationInFrames={V_dog_favorite.FRAMES} fps={V_dog_favorite.FPS} width={V_dog_favorite.WIDTH} height={V_dog_favorite.HEIGHT} />
      <Composition id="DogFollows" component={V_dog_follows.DogFollows} durationInFrames={V_dog_follows.FRAMES} fps={V_dog_follows.FPS} width={V_dog_follows.WIDTH} height={V_dog_follows.HEIGHT} />
      <Composition id="DogLicks" component={V_dog_licks.DogLicks} durationInFrames={V_dog_licks.FRAMES} fps={V_dog_licks.FPS} width={V_dog_licks.WIDTH} height={V_dog_licks.HEIGHT} />
      <Composition id="DogPaw" component={V_dog_paw.DogPaw} durationInFrames={V_dog_paw.FRAMES} fps={V_dog_paw.FPS} width={V_dog_paw.WIDTH} height={V_dog_paw.HEIGHT} />
      <Composition id="DogFiveThings" component={V_dog_five_things.DogFiveThings} durationInFrames={V_dog_five_things.FRAMES} fps={V_dog_five_things.FPS} width={V_dog_five_things.WIDTH} height={V_dog_five_things.HEIGHT} />
      <Composition id="DogStare" component={V_dog_stare.DogStare} durationInFrames={V_dog_stare.FRAMES} fps={V_dog_stare.FPS} width={V_dog_stare.WIDTH} height={V_dog_stare.HEIGHT} />
      <Composition id="DogTilt" component={V_dog_tilt.DogTilt} durationInFrames={V_dog_tilt.FRAMES} fps={V_dog_tilt.FPS} width={V_dog_tilt.WIDTH} height={V_dog_tilt.HEIGHT} />
      <Composition id="DogSleep" component={V_dog_sleep.DogSleep} durationInFrames={V_dog_sleep.FRAMES} fps={V_dog_sleep.FPS} width={V_dog_sleep.WIDTH} height={V_dog_sleep.HEIGHT} />
      <Composition id="DogLove" component={V_dog_love.DogLove} durationInFrames={V_dog_love.FRAMES} fps={V_dog_love.FPS} width={V_dog_love.WIDTH} height={V_dog_love.HEIGHT} />
      <Composition id="DogGaze" component={V_dog_gaze.DogGaze} durationInFrames={V_dog_gaze.FRAMES} fps={V_dog_gaze.FPS} width={V_dog_gaze.WIDTH} height={V_dog_gaze.HEIGHT} />
      <Composition id="DogToys" component={V_dog_toys.DogToys} durationInFrames={V_dog_toys.FRAMES} fps={V_dog_toys.FPS} width={V_dog_toys.WIDTH} height={V_dog_toys.HEIGHT} />
      <Composition id="DogStretch" component={V_dog_stretch.DogStretch} durationInFrames={V_dog_stretch.FRAMES} fps={V_dog_stretch.FPS} width={V_dog_stretch.WIDTH} height={V_dog_stretch.HEIGHT} />
      <Composition id="DogZoomies" component={V_dog_zoomies.DogZoomies} durationInFrames={V_dog_zoomies.FRAMES} fps={V_dog_zoomies.FPS} width={V_dog_zoomies.WIDTH} height={V_dog_zoomies.HEIGHT} />
      <Composition id="DogClimbs" component={V_dog_climbs.DogClimbs} durationInFrames={V_dog_climbs.FRAMES} fps={V_dog_climbs.FPS} width={V_dog_climbs.WIDTH} height={V_dog_climbs.HEIGHT} />
      <Composition id="DogBelly" component={V_dog_belly.DogBelly} durationInFrames={V_dog_belly.FRAMES} fps={V_dog_belly.FPS} width={V_dog_belly.WIDTH} height={V_dog_belly.HEIGHT} />
      <Composition id="DogYawn" component={V_dog_yawn.DogYawn} durationInFrames={V_dog_yawn.FRAMES} fps={V_dog_yawn.FPS} width={V_dog_yawn.WIDTH} height={V_dog_yawn.HEIGHT} />
      <Composition id="DogBathroom" component={V_dog_bathroom.DogBathroom} durationInFrames={V_dog_bathroom.FRAMES} fps={V_dog_bathroom.FPS} width={V_dog_bathroom.WIDTH} height={V_dog_bathroom.HEIGHT} />
      <Composition id="DogLean" component={V_dog_lean.DogLean} durationInFrames={V_dog_lean.FRAMES} fps={V_dog_lean.FPS} width={V_dog_lean.WIDTH} height={V_dog_lean.HEIGHT} />
      <Composition id="DogMistakes" component={V_dog_mistakes.DogMistakes} durationInFrames={V_dog_mistakes.FRAMES} fps={V_dog_mistakes.FPS} width={V_dog_mistakes.WIDTH} height={V_dog_mistakes.HEIGHT} />
      <Composition id="DogUnhappy" component={V_dog_unhappy.DogUnhappy} durationInFrames={V_dog_unhappy.FRAMES} fps={V_dog_unhappy.FPS} width={V_dog_unhappy.WIDTH} height={V_dog_unhappy.HEIGHT} />
      <Composition id="DogTrust" component={V_dog_trust.DogTrust} durationInFrames={V_dog_trust.FRAMES} fps={V_dog_trust.FPS} width={V_dog_trust.WIDTH} height={V_dog_trust.HEIGHT} />
      <Composition id="DogSigns" component={V_dog_signs.DogSigns} durationInFrames={V_dog_signs.FRAMES} fps={V_dog_signs.FPS} width={V_dog_signs.WIDTH} height={V_dog_signs.HEIGHT} />
      <Composition id="DogSleepSpots" component={V_dog_sleep_spots.DogSleepSpots} durationInFrames={V_dog_sleep_spots.FRAMES} fps={V_dog_sleep_spots.FPS} width={V_dog_sleep_spots.WIDTH} height={V_dog_sleep_spots.HEIGHT} />
      <Composition id="DogYourPerson" component={V_dog_your_person.DogYourPerson} durationInFrames={V_dog_your_person.FRAMES} fps={V_dog_your_person.FPS} width={V_dog_your_person.WIDTH} height={V_dog_your_person.HEIGHT} />
      <Composition id="DogJealous" component={V_dog_jealous.DogJealous} durationInFrames={V_dog_jealous.FRAMES} fps={V_dog_jealous.FPS} width={V_dog_jealous.WIDTH} height={V_dog_jealous.HEIGHT} />
      <Composition id="DogTail" component={V_dog_tail.DogTail} durationInFrames={V_dog_tail.FRAMES} fps={V_dog_tail.FPS} width={V_dog_tail.WIDTH} height={V_dog_tail.HEIGHT} />
      <Composition id="DogResemble" component={V_dog_resemble.DogResemble} durationInFrames={V_dog_resemble.FRAMES} fps={V_dog_resemble.FPS} width={V_dog_resemble.WIDTH} height={V_dog_resemble.HEIGHT} />
      <Composition id="DogSad" component={V_dog_sad.DogSad} durationInFrames={V_dog_sad.FRAMES} fps={V_dog_sad.FPS} width={V_dog_sad.WIDTH} height={V_dog_sad.HEIGHT} />
      <Composition id="DogOlder" component={V_dog_older.DogOlder} durationInFrames={V_dog_older.FRAMES} fps={V_dog_older.FPS} width={V_dog_older.WIDTH} height={V_dog_older.HEIGHT} />
      <Composition id="ThumbDoor" component={V_dog_door.ThumbDoor} durationInFrames={1} fps={24} width={1920} height={1080} />
      <Composition id="DogDoor" component={V_dog_door.DogDoor} durationInFrames={V_dog_door.FRAMES} fps={V_dog_door.FPS} width={V_dog_door.WIDTH} height={V_dog_door.HEIGHT} />
      {V_dog_door.SHORT_LIST.map((c) => (
        <Composition key={c.id} id={c.id} component={c.C} durationInFrames={c.frames} fps={V_dog_door.SHORT_FPS} width={1080} height={1920} />
      ))}
      <Composition id="DogStop" component={V_dog_stop.DogStop} durationInFrames={V_dog_stop.FRAMES} fps={V_dog_stop.FPS} width={V_dog_stop.WIDTH} height={V_dog_stop.HEIGHT} />
      {/* @videos-compositions */}
    </Folder>
    <Folder name="Shorts">
      {SHORTS.LIST.map((s) => (
        <Composition key={s.id} id={s.id} component={s.Component} durationInFrames={s.frames} fps={SHORTS.FPS} width={SHORTS.WIDTH} height={SHORTS.HEIGHT} />
      ))}
    </Folder>
  </>
);
