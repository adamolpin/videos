// shorts.js — YouTube Shorts recycled from the four dog videos (1080×1920, 24 fps).
// Each Short is one continuous stretch of a video's untouched voiceover, re-rendered from the same scenes:
// the source scene is drawn off-screen at 1920×1080 (its label pills switched off), and a window of it, re-framed per
// shot on where the action is, sits over a blurred, darkened copy of the same frame. Bold word-by-word captions
// (from the word timings) sit in the center-lower third, clear of the bottom 20 % and the right edge. A 2.5 s
// "Full video on the channel" card ends each Short, with no extra voice.
import { E, alpha, clamp, ramp, rect, text } from "../../stickman/kit.js";
import { GOLD, RED, pill } from "../../stickman/broll.js";
import { dog, WARM } from "../dog-leave-house/dog.js";
import * as V1 from "../dog-leave-house/dog-leave-house.js";
import * as V2 from "../dog-walks/dog-walks.js";
import * as V3 from "../dog-talk/dog-talk.js";
import * as V4 from "../dog-bed/dog-bed.js";
import * as V5 from "../dog-favorite/dog-favorite.js";
import * as V6 from "../dog-follows/dog-follows.js";
import * as V7 from "../dog-licks/dog-licks.js";
import * as V8 from "../dog-paw/dog-paw.js";
import * as V9 from "../dog-five-things/dog-five-things.js";
import * as V10 from "../dog-stare/dog-stare.js";
import * as V11 from "../dog-tilt/dog-tilt.js";
import * as V12 from "../dog-sleep/dog-sleep.js";
import * as V13 from "../dog-love/dog-love.js";
import * as V14 from "../dog-gaze/dog-gaze.js";
import * as V15 from "../dog-toys/dog-toys.js";
import * as V16 from "../dog-stretch/dog-stretch.js";
import * as V17 from "../dog-zoomies/dog-zoomies.js";
import * as V18 from "../dog-climbs/dog-climbs.js";
import * as V19 from "../dog-belly/dog-belly.js";
import * as V20 from "../dog-yawn/dog-yawn.js";
import * as V21 from "../dog-bathroom/dog-bathroom.js";
import * as V22 from "../dog-lean/dog-lean.js";
import * as V23 from "../dog-mistakes/dog-mistakes.js";
import * as V24 from "../dog-unhappy/dog-unhappy.js";
import * as V25 from "../dog-trust/dog-trust.js";
import * as V26 from "../dog-signs/dog-signs.js";
import * as V27 from "../dog-sleep-spots/dog-sleep-spots.js";
import * as V28 from "../dog-your-person/dog-your-person.js";
import * as V29 from "../dog-jealous/dog-jealous.js";
import * as V30 from "../dog-tail/dog-tail.js";
import * as V31 from "../dog-resemble/dog-resemble.js";
import * as V32 from "../dog-stop/dog-stop.js";
import * as V33 from "../dog-sad/dog-sad.js";
import * as V34 from "../dog-older/dog-older.js";
import { T as T1 } from "../dog-leave-house/times.js";
import { T as T2 } from "../dog-walks/times.js";
import { T as T3 } from "../dog-talk/times.js";
import { T as T4 } from "../dog-bed/times.js";
import { T as T5 } from "../dog-favorite/times.js";
import { T as T6 } from "../dog-follows/times.js";
import { WORDS as W1 } from "../dog-leave-house/words.js";
import { WORDS as W2 } from "../dog-walks/words.js";
import { WORDS as W3 } from "../dog-talk/words.js";
import { WORDS as W4 } from "../dog-bed/words.js";
import { WORDS as W5 } from "../dog-favorite/words.js";
import { WORDS as W6 } from "../dog-follows/words.js";
import { WORDS as W7 } from "../dog-licks/words.js";
import { WORDS as W8 } from "../dog-paw/words.js";
import { WORDS as W9 } from "../dog-five-things/words.js";
import { WORDS as W10 } from "../dog-stare/words.js";
import { WORDS as W11 } from "../dog-tilt/words.js";
import { WORDS as W12 } from "../dog-sleep/words.js";
import { WORDS as W13 } from "../dog-love/words.js";
import { WORDS as W14 } from "../dog-gaze/words.js";
import { WORDS as W15 } from "../dog-toys/words.js";
import { WORDS as W16 } from "../dog-stretch/words.js";
import { WORDS as W17 } from "../dog-zoomies/words.js";
import { WORDS as W18 } from "../dog-climbs/words.js";
import { WORDS as W19 } from "../dog-belly/words.js";
import { WORDS as W20 } from "../dog-yawn/words.js";
import { WORDS as W21 } from "../dog-bathroom/words.js";
import { WORDS as W22 } from "../dog-lean/words.js";
import { WORDS as W23 } from "../dog-mistakes/words.js";
import { WORDS as W24 } from "../dog-unhappy/words.js";
import { WORDS as W25 } from "../dog-trust/words.js";
import { WORDS as W26 } from "../dog-signs/words.js";
import { WORDS as W27 } from "../dog-sleep-spots/words.js";
import { WORDS as W28 } from "../dog-your-person/words.js";
import { WORDS as W29 } from "../dog-jealous/words.js";
import { WORDS as W30 } from "../dog-tail/words.js";
import { WORDS as W31 } from "../dog-resemble/words.js";
import { WORDS as W32 } from "../dog-stop/words.js";
import { WORDS as W33 } from "../dog-sad/words.js";
import { WORDS as W34 } from "../dog-older/words.js";

export const FPS = 24;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const CARD = 2.5; // the end card, after the voice

const SRC = {
  "dog-leave-house": { mod: V1, T: T1, WORDS: W1, title: "What Your Dog Actually Thinks When You Leave the House" },
  "dog-walks": { mod: V2, T: T2, WORDS: W2, title: "If You Walk Your Dog Every Day, This Is What It Does to Their Brain" },
  "dog-talk": { mod: V3, T: T3, WORDS: W3, title: "If You Talk to Your Dog Every Day, This Is What It Does to Their Brain" },
  "dog-bed": { mod: V4, T: T4, WORDS: W4, title: "If Your Dog Sleeps in Your Bed, This Is What It Actually Does to Their Brain" },
  "dog-favorite": { mod: V5, T: T5, WORDS: W5, title: "How Your Dog Actually Chooses a Favorite Human" },
  "dog-follows": { mod: V6, T: T6, WORDS: W6, title: "What Does It Actually Mean When Your Dog Follows You Everywhere?" },
  "dog-licks": { mod: V7, T: V7.T, WORDS: W7, title: "What Does It Actually Mean When Your Dog Licks You?" },
  "dog-paw": { mod: V8, T: V8.T, WORDS: W8, title: "What Does It Actually Mean When Your Dog Puts a Paw on You?" },
  "dog-five-things": { mod: V9, T: V9.T, WORDS: W9, title: "5 Things Dogs Love That Owners Rarely Do" },
  "dog-stare": { mod: V10, T: V10.T, WORDS: W10, title: "What Does It Actually Mean When Your Dog Stares at You?" },
  "dog-tilt": { mod: V11, T: V11.T, WORDS: W11, title: "What Does It Actually Mean When Your Dog Tilts Their Head?" },
  "dog-sleep": { mod: V12, T: V12.T, WORDS: W12, title: "Psychology of Dogs That Sleep With You" },
  "dog-love": { mod: V13, T: V13.T, WORDS: W13, title: "Psychology of How Dogs Feel Your Love" },
  "dog-gaze": { mod: V14, T: V14.T, WORDS: W14, title: "Psychology of Dogs That Stare at You" },
  "dog-toys": { mod: V15, T: V15.T, WORDS: W15, title: "Why Your Dog Brings You Toys" },
  "dog-stretch": { mod: V16, T: V16.T, WORDS: W16, title: "Why Your Dog Stretches When They See You" },
  "dog-zoomies": { mod: V17, T: V17.T, WORDS: W17, title: "Why Your Dog Gets the Zoomies" },
  "dog-climbs": { mod: V18, T: V18.T, WORDS: W18, title: "Why Your Dog Climbs On You" },
  "dog-belly": { mod: V19, T: V19.T, WORDS: W19, title: "Why Your Dog Shows You Their Belly" },
  "dog-yawn": { mod: V20, T: V20.T, WORDS: W20, title: "Why Your Dog Yawns When You're Around" },
  "dog-bathroom": { mod: V21, T: V21.T, WORDS: W21, title: "Why Your Dog Follows You Into The Bathroom" },
  "dog-lean": { mod: V22, T: V22.T, WORDS: W22, title: "Why Your Dog Leans On You" },
  "dog-mistakes": { mod: V23, T: V23.T, WORDS: W23, title: "6 Mistakes That Make Your Dog Think You Don't Love Them" },
  "dog-unhappy": { mod: V24, T: V24.T, WORDS: W24, title: "7 Warning Signs Your Dog Is Secretly Unhappy" },
  "dog-trust": { mod: V25, T: V25.T, WORDS: W25, title: "7 Habits That Break Your Dog's Trust" },
  "dog-signs": { mod: V26, T: V26.T, WORDS: W26, title: "7 Signs Your Dog Doesn't Trust You" },
  "dog-sleep-spots": { mod: V27, T: V27.T, WORDS: W27, title: "7 Sleeping Spots That Reveal How Your Dog Feels" },
  "dog-your-person": { mod: V28, T: V28.T, WORDS: W28, title: "7 Signs Your Dog Sees You as Their Person" },
  "dog-jealous": { mod: V29, T: V29.T, WORDS: W29, title: "7 Signs Your Dog Is Jealous (Don't Ignore #1)" },
  "dog-tail": { mod: V30, T: V30.T, WORDS: W30, title: "Why a Wagging Tail Doesn't Mean Your Dog Is Happy" },
  "dog-resemble": { mod: V31, T: V31.T, WORDS: W31, title: "Why Dogs Really Look Like Their Owners" },
  "dog-stop": { mod: V32, T: V32.T, WORDS: W32, title: "Stop Doing This to Your Dog" },
  "dog-sad": { mod: V33, T: V33.T, WORDS: W33, title: "Your Dog Knows When You're Sad" },
  "dog-older": { mod: V34, T: V34.T, WORDS: W34, title: "Never Ignore This Change in Your Older Dog" },
};

// id · source · part number · voice window [s0, s1) in the source's seconds
export const SHORTS = [
  { id: "ShortLeave1", slug: "dog-leave-house", n: 1, s0: 0.08, s1: 38.22 },
  { id: "ShortLeave2", slug: "dog-leave-house", n: 2, s0: 163.0, s1: 199.98 },
  { id: "ShortLeave3", slug: "dog-leave-house", n: 3, s0: 344.38, s1: 394.2 },
  { id: "ShortWalks1", slug: "dog-walks", n: 1, s0: 57.1, s1: 107.42 },
  { id: "ShortWalks2", slug: "dog-walks", n: 2, s0: 139.88, s1: 190.58 },
  { id: "ShortTalk1", slug: "dog-talk", n: 1, s0: 30.0, s1: 71.56 },
  { id: "ShortTalk2", slug: "dog-talk", n: 2, s0: 120.94, s1: 151.6 },
  { id: "ShortTalk3", slug: "dog-talk", n: 3, s0: 151.96, s1: 198.58 },
  { id: "ShortBed1", slug: "dog-bed", n: 1, s0: 45.38, s1: 79.08 },
  { id: "ShortBed2", slug: "dog-bed", n: 2, s0: 119.88, s1: 160.5 },
  { id: "ShortBed3", slug: "dog-bed", n: 3, s0: 202.28, s1: 232.12 },
  // video 5: each opens on a hook pill (Pod, #138) and ends on its payoff line
  { id: "ShortFav1", slug: "dog-favorite", n: 1, s0: 19.05, s1: 66.76, hook: "IS IT WHOEVER FEEDS THEM?" },
  { id: "ShortFav2", slug: "dog-favorite", n: 2, s0: 69.55, s1: 112.58, hook: "THE STRANGER IN THE CHAIR" },
  { id: "ShortFav3", slug: "dog-favorite", n: 3, s0: 112.52, s1: 146.92, hook: "THE LOOK THAT BONDS YOU" },
  { id: "ShortFol1", slug: "dog-follows", n: 1, s0: 18.12, s1: 61.95, hook: "THEY'RE NOT JUST NEEDY" },
  { id: "ShortFol2", slug: "dog-follows", n: 2, s0: 98.94, s1: 131.05, hook: "WHY YOUR DOG CHECKS WITH YOU" },
  { id: "ShortFol3", slug: "dog-follows", n: 3, s0: 165.76, s1: 197.85, hook: "CLINGY OR ANXIOUS?" },
  { id: "ShortLick1", slug: "dog-licks", n: 1, s0: 30.02, s1: 75.3, hook: "WOLF PUPS DID THIS FIRST" },
  { id: "ShortLick2", slug: "dog-licks", n: 2, s0: 75.35, s1: 107.2, hook: "IT'S NOT JUST A KISS" },
  { id: "ShortLick3", slug: "dog-licks", n: 3, s0: 107.2, s1: 154.06, hook: "A LICK CAN BE A REQUEST" },
  { id: "ShortPaw1", slug: "dog-paw", n: 1, s0: 18.62, s1: 61.77, hook: "A PAW IS NOT A SECRET CODE" },
  { id: "ShortPaw2", slug: "dog-paw", n: 2, s0: 139.38, s1: 175.63, hook: "IGNORED PAWS COME BACK" },
  { id: "ShortPaw3", slug: "dog-paw", n: 3, s0: 101.62, s1: 139.38, hook: "YOUR DOG READS YOUR FACE" },
  { id: "ShortFive1", slug: "dog-five-things", n: 1, s0: 28.42, s1: 65.84, hook: "DOGS PICKED PETTING OVER PRAISE" },
  { id: "ShortFive2", slug: "dog-five-things", n: 2, s0: 65.84, s1: 110.42, hook: "JUST SIT THERE. IT COUNTS." },
  { id: "ShortFive3", slug: "dog-five-things", n: 3, s0: 136.74, s1: 181.9, hook: "LET THEM FIGURE IT OUT" },
  { id: "ShortStare1", slug: "dog-stare", n: 1, s0: 33.35, s1: 70.04, hook: "WOLVES DIDN'T LOOK BACK. DOGS DID." },
  { id: "ShortStare2", slug: "dog-stare", n: 2, s0: 70.04, s1: 102.2, hook: "THEY STARE MORE WHEN YOU'RE WATCHING" },
  { id: "ShortStare3", slug: "dog-stare", n: 3, s0: 102.2, s1: 146.89, hook: "ARE PUPPY EYES A MESSAGE?" },
  { id: "ShortTilt1", slug: "dog-tilt", n: 1, s0: 34.76, s1: 86.1, hook: "TILTS GO WITH KNOWING THE WORD" },
  { id: "ShortTilt2", slug: "dog-tilt", n: 2, s0: 86.1, s1: 123.74, hook: "EVERY DOG HAS A FAVORITE SIDE" },
  { id: "ShortTilt3", slug: "dog-tilt", n: 3, s0: 145.22, s1: 178.4, hook: "A TILT THAT WON'T GO AWAY" },
  // video 12: Short 1 drops one stretch of the source (cut: [from, to)) — the "more specific" line and the like/subscribe ask
  { id: "ShortSleep1", slug: "dog-sleep", n: 1, s0: 0.03, s1: 54.84, cut: [7.74, 15.04], hook: "IT'S NOT JUST WARMTH" },
  { id: "ShortSleep2", slug: "dog-sleep", n: 2, s0: 75.06, s1: 109.36, hook: "THE BOND SHOWS IN THEIR SLEEP" },
  { id: "ShortSleep3", slug: "dog-sleep", n: 3, s0: 154.5, s1: 191.96, hook: "NOT ALL CLOSENESS MEANS CALM" },
  { id: "ShortLove1", slug: "dog-love", n: 1, s0: 0.01, s1: 52.84, cut: [20.0, 28.4], hook: "IT'S NOT THE FOOD" },
  { id: "ShortLove2", slug: "dog-love", n: 2, s0: 103.2, s1: 140.87, hook: "YOUR SCENT IS A REWARD" },
  { id: "ShortLove3", slug: "dog-love", n: 3, s0: 166.34, s1: 202.86, hook: "THE GREETING IS A REUNION" },
  { id: "ShortGaze1", slug: "dog-gaze", n: 1, s0: 0.0, s1: 27.62, pad: 0.15, hook: "IT'S NOT A REQUEST" },
  { id: "ShortGaze2", slug: "dog-gaze", n: 2, s0: 114.48, s1: 159.14, hook: "THE STARE IS A LOOP" },
  { id: "ShortGaze3", slug: "dog-gaze", n: 3, s0: 207.96, s1: 248.85, hook: "NOT EVERY STARE IS THE SAME" },
  { id: "ShortToys1", slug: "dog-toys", n: 1, s0: 0.0, s1: 28.15, hook: "IT'S NOT THE TOY" },
  { id: "ShortToys2", slug: "dog-toys", n: 2, s0: 157.62, s1: 190.42, hook: "131 VS 35" },
  { id: "ShortToys3", slug: "dog-toys", n: 3, s0: 297.3, s1: 338.08, hook: "IT'S AN OFFER" },
  { id: "ShortStretch1", slug: "dog-stretch", n: 1, s0: 0.0, s1: 39.45, tight: true, wEnd: 38.88, hook: "THAT'S THE WRONG READ" },
  { id: "ShortStretch2", slug: "dog-stretch", n: 2, s0: 189.55, s1: 220.8, tight: true, wEnd: 220.29, hook: "409 OF 414 BOWS" },
  { id: "ShortStretch3", slug: "dog-stretch", n: 3, s0: 303.95, s1: 337.52, tight: true, wEnd: 337.01, hook: "WHAT SET IT OFF WAS YOU" },
  { id: "ShortZoomies1", slug: "dog-zoomies", n: 1, s0: 0.0, s1: 33.38, tight: true, wEnd: 32.89, hook: "IS THIS NORMAL?" },
  { id: "ShortZoomies2", slug: "dog-zoomies", n: 2, s0: 209.8, s1: 239.42, tight: true, wEnd: 238.88, hook: "PICK ONE" },
  { id: "ShortZoomies3", slug: "dog-zoomies", n: 3, s0: 296.24, s1: 340.8, tight: true, wEnd: 340.24, hook: "HAPPY OR STRESSED?" },
  { id: "ShortClimbs1", slug: "dog-climbs", n: 1, s0: 0.0, s1: 31.81, tight: true, wEnd: 31.31, hook: "NOT NOW" },
  { id: "ShortClimbs2", slug: "dog-climbs", n: 2, s0: 80.0, s1: 113.57, tight: true, wEnd: 112.95, hook: "YOUR SECURE BASE" },
  { id: "ShortClimbs3", slug: "dog-climbs", n: 3, s0: 286.8, s1: 326.9, tight: true, wEnd: 326.4, hook: "NOT DOMINANCE" },
  { id: "ShortBelly1", slug: "dog-belly", n: 1, s0: 0.0, s1: 37.7, tight: true, wEnd: 37.2, hook: "NOT A REQUEST" },
  { id: "ShortBelly2", slug: "dog-belly", n: 2, s0: 161.6, s1: 205.7, tight: true, wEnd: 205.2, hook: "NONE SUBMISSIVE" },
  { id: "ShortBelly3", slug: "dog-belly", n: 3, s0: 205.75, s1: 250.44, tight: true, wEnd: 249.94, hook: "PICK ONE" },
  { id: "ShortYawn1", slug: "dog-yawn", n: 1, s0: 0.0, s1: 34.42, tight: true, wEnd: 33.92, hook: "NOT SLEEPY" },
  { id: "ShortYawn2", slug: "dog-yawn", n: 2, s0: 149.0, s1: 196.48, tight: true, wEnd: 195.98, hook: "PICK ONE" },
  { id: "ShortYawn3", slug: "dog-yawn", n: 3, s0: 251.65, s1: 310.39, tight: true, wEnd: 309.89, hook: "NOT EMPATHY" },
  { id: "ShortBath1", slug: "dog-bathroom", n: 1, s0: 0.0, s1: 47.83, tight: true, wEnd: 47.33, hook: "NOT LOYALTY" },
  { id: "ShortBath2", slug: "dog-bathroom", n: 2, s0: 237.3, s1: 293.55, tight: true, wEnd: 293.05, hook: "PICK ONE" },
  { id: "ShortBath3", slug: "dog-bathroom", n: 3, s0: 155.2, s1: 211.68, tight: true, wEnd: 211.2, hook: "RELAXED OR ANXIOUS" },
  { id: "ShortLean1", slug: "dog-lean", n: 1, s0: 0.0, s1: 35.15, tight: true, wEnd: 34.65, hook: "NOT AFFECTION" },
  { id: "ShortLean2", slug: "dog-lean", n: 2, s0: 185.7, s1: 230.4, tight: true, wEnd: 229.9, hook: "PICK ONE" },
  { id: "ShortLean3", slug: "dog-lean", n: 3, s0: 266.2, s1: 300.1, tight: true, wEnd: 299.6, hook: "A TRUST SIGNAL" },
  { id: "ShortMistakes1", slug: "dog-mistakes", n: 1, s0: 0.0, s1: 37.56, tight: true, wEnd: 37.06, hook: "NEVER DO THIS" },
  { id: "ShortMistakes2", slug: "dog-mistakes", n: 2, s0: 171.85, s1: 221.0, tight: true, wEnd: 220.5, hook: "SAY HELLO FIRST" },
  { id: "ShortMistakes3", slug: "dog-mistakes", n: 3, s0: 352.5, s1: 395.34, tight: true, wEnd: 394.84, hook: "THE MOST IMPORTANT" },
  { id: "ShortUnhappy1", slug: "dog-unhappy", n: 1, s0: 0.0, s1: 42.3, tight: true, wEnd: 41.8, hook: "QUIET ISN'T HAPPY" },
  { id: "ShortUnhappy2", slug: "dog-unhappy", n: 2, s0: 227.77, s1: 266.6, tight: true, wEnd: 266.1, hook: "NOT INDEPENDENCE" },
  { id: "ShortUnhappy3", slug: "dog-unhappy", n: 3, s0: 323.32, s1: 363.56, tight: true, wEnd: 363.06, hook: "DON'T IGNORE THIS" },
  { id: "ShortTrust1", slug: "dog-trust", n: 1, s0: 244.62, s1: 292.2, cut: [254.3, 255.45], tight: true, wEnd: 291.7, hook: "THE GUILTY LOOK" },
  { id: "ShortTrust2", slug: "dog-trust", n: 2, s0: 294.74, s1: 349.22, tight: true, wEnd: 348.72, hook: "STOP HUGGING HIM" },
  { id: "ShortTrust3", slug: "dog-trust", n: 3, s0: 351.8, s1: 397.4, tight: true, wEnd: 396.9, hook: "THE MOST IMPORTANT" },
  { id: "ShortTrust4", slug: "dog-trust", n: 4, s0: 51.3, s1: 98.58, tight: true, wEnd: 98.08, hook: "THE FAKE THROW" },
  { id: "ShortSigns1", slug: "dog-signs", n: 1, s0: 193.94, s1: 237.84, tight: true, wEnd: 237.34, hook: "NOT GUILT, FEAR" },
  { id: "ShortSigns2", slug: "dog-signs", n: 2, s0: 288.96, s1: 336.7, tight: true, wEnd: 336.2, hook: "CAN'T RELAX" },
  { id: "ShortSigns3", slug: "dog-signs", n: 3, s0: 336.69, s1: 384.72, tight: true, wEnd: 384.22, hook: "THE MOST IMPORTANT" },
  { id: "ShortSigns4", slug: "dog-signs", n: 4, s0: 251.1, s1: 289.18, tight: true, wEnd: 288.68, hook: "NEVER PUNISH A GROWL" },
  { id: "ShortSpots1", slug: "dog-sleep-spots", n: 1, s0: 41.3, s1: 84.8, tight: true, wEnd: 84.15, hook: "NOT REJECTION" },
  { id: "ShortSpots2", slug: "dog-sleep-spots", n: 2, s0: 123.3, s1: 165.95, tight: true, wEnd: 165.45, hook: "A QUIET COMPLIMENT" },
  { id: "ShortSpots3", slug: "dog-sleep-spots", n: 3, s0: 207.0, s1: 249.25, pad: 0.2, tight: true, wEnd: 248.9, hook: "YOUR SCENT" },
  { id: "ShortSpots4", slug: "dog-sleep-spots", n: 4, s0: 294.8, s1: 337.8, tight: true, wEnd: 337.3, hook: "THE MOST IMPORTANT" },
  { id: "ShortPerson1", slug: "dog-your-person", n: 1, s0: 39.5, s1: 70.65, tight: true, wEnd: 70.15, hook: "THE LOOK BACK" },
  { id: "ShortPerson2", slug: "dog-your-person", n: 2, s0: 159.45, s1: 202.0, tight: true, wEnd: 201.5, hook: "THEY HOLD YOUR GAZE" },
  { id: "ShortPerson3", slug: "dog-your-person", n: 3, s0: 207.8, s1: 250.7, tight: true, wEnd: 250.2, hook: "NOT CLINGY" },
  { id: "ShortPerson4", slug: "dog-your-person", n: 4, s0: 291.0, s1: 348.85, tight: true, wEnd: 348.35, hook: "THE MOST IMPORTANT" },
  { id: "ShortJealous1", slug: "dog-jealous", n: 1, s0: 38.75, s1: 86.35, tight: true, wEnd: 85.85, hook: "THE NUDGE" },
  { id: "ShortJealous2", slug: "dog-jealous", n: 2, s0: 147.9, s1: 200.25, tight: true, wEnd: 199.75, hook: "THE TOY DOG TEST" },
  { id: "ShortJealous3", slug: "dog-jealous", n: 3, s0: 243.3, s1: 285.33, tight: true, wEnd: 284.85, hook: "ONE IN FOUR SNAPPED" },
  { id: "ShortJealous4", slug: "dog-jealous", n: 4, s0: 285.0, s1: 332.33, tight: true, wEnd: 331.85, hook: "EVEN OUT OF SIGHT" },
  // V30 (Adam's audit, Dec 21): each Short opens on a standalone hook line written into the script
  { id: "ShortTail1", slug: "dog-tail", n: 1, s0: 24.45, s1: 56.18, tight: true, wEnd: 55.68, hook: "NOT A HAPPY METER" },
  { id: "ShortTail2", slug: "dog-tail", n: 2, s0: 121.75, s1: 165.92, tight: true, wEnd: 165.42, hook: "IT SWITCHES SIDES" },
  { id: "ShortTail3", slug: "dog-tail", n: 3, s0: 169.65, s1: 204.92, tight: true, wEnd: 204.42, hook: "DOGS READ IT TOO" },
  { id: "ShortTail4", slug: "dog-tail", n: 4, s0: 211.14, s1: 247.58, tight: true, wEnd: 247.1, hook: "DON'T REACH OUT" },
  { id: "ShortResemble1", slug: "dog-resemble", n: 1, s0: 21.46, s1: 51.91, tight: true, wEnd: 51.41, hook: "PICK THE OWNER" },
  { id: "ShortResemble2", slug: "dog-resemble", n: 2, s0: 102.13, s1: 145.84, tight: true, wEnd: 145.34, hook: "YOUR DOG COPIES YOU" },
  { id: "ShortResemble3", slug: "dog-resemble", n: 3, s0: 147.49, s1: 187.42, tight: true, wEnd: 186.92, hook: "WOLVES DON'T" },
  { id: "ShortResemble4", slug: "dog-resemble", n: 4, s0: 193.35, s1: 246.09, tight: true, wEnd: 245.59, hook: "YOUR STRESS, THEIR HAIR" },
  { id: "ShortStop1", slug: "dog-stop", n: 1, s0: 27.09, s1: 66.05, tight: true, wEnd: 65.55, hook: "THE HEAD PAT" },
  { id: "ShortStop2", slug: "dog-stop", n: 2, s0: 68.95, s1: 106.2, tight: true, wEnd: 105.76, hook: "SAME TOY. OPPOSITE RESULT." },
  { id: "ShortStop3", slug: "dog-stop", n: 3, s0: 141.25, s1: 189.48, tight: true, wEnd: 188.98, hook: "EXTRA TREATS, FEWER YEARS" },
  { id: "ShortStop4", slug: "dog-stop", n: 4, s0: 238.34, s1: 287.34, cut: [250.89, 251.34], tight: true, wEnd: 286.84, hook: "NOT NAUGHTY" },
  { id: "ShortSad1", slug: "dog-sad", n: 1, s0: 28.33, s1: 69.1, tight: true, wEnd: 68.62, hook: "WHEN SOMEONE CRIES" },
  { id: "ShortSad2", slug: "dog-sad", n: 2, s0: 87.43, s1: 119.9, tight: true, wEnd: 119.4, hook: "WOULD YOUR DOG HELP?" },
  { id: "ShortSad3", slug: "dog-sad", n: 3, s0: 133.39, s1: 168.4, tight: true, wEnd: 167.9, hook: "THEY SMELL YOUR STRESS" },
  { id: "ShortSad4", slug: "dog-sad", n: 4, s0: 209.31, s1: 259.8, tight: true, wEnd: 259.37, hook: "A STRANGER'S STRESS" },
  { id: "ShortOlder1", slug: "dog-older", n: 1, s0: 46.87, s1: 80.06, tight: true, wEnd: 79.56, hook: "14.2% VS 1.9%" },
  { id: "ShortOlder2", slug: "dog-older", n: 2, s0: 94.4, s1: 135.96, tight: true, wEnd: 135.46, hook: "THE WRONG SIDE OF THE DOOR" },
  { id: "ShortOlder3", slug: "dog-older", n: 3, s0: 186.46, s1: 231.38, tight: true, wEnd: 230.88, hook: "6.47×" },
  { id: "ShortOlder4", slug: "dog-older", n: 4, s0: 233.96, s1: 282.84, tight: true, wEnd: 282.34, hook: "CAUGHT EARLY" },
].map((s) => {
  const gap = s.cut ? s.cut[1] - s.cut[0] : 0;
  const voice = s.s1 - s.s0 - gap + (s.pad || 0);
  // tight (V16+): the Short ends ~0.5 s after the last word (wEnd, source time); the end card plays fast inside that tail
  const cardAt = s.tight ? s.wEnd - s.s0 - gap : voice;
  return { ...s, title: SRC[s.slug].title, voice, cardAt, seconds: +(voice + (s.tight ? 0 : CARD)).toFixed(3) };
});
// source time ↔ Short time, across an optional cut
const gapOf = (sh) => (sh.cut ? sh.cut[1] - sh.cut[0] : 0);
export const toSrc = (sh, t) => sh.s0 + t + (sh.cut && sh.s0 + t >= sh.cut[0] ? gapOf(sh) : 0);
const inWin = (sh, st) => st >= sh.s0 - 0.05 && st < sh.s1 && !(sh.cut && st >= sh.cut[0] - 0.05 && st < sh.cut[1] - 0.05);
const toShort = (sh, st) => (sh.cut && st >= sh.cut[0] - 0.05 ? (st < sh.cut[1] - 0.05 ? sh.cut[0] : st - gapOf(sh)) : st) - sh.s0;

// caption spellings where the word list (lower case, no punctuation) needs help; keyed "slug:index"
const FIX = {"dog-older:695": "", "dog-older:185": "14.2%", "dog-older:186": "", "dog-older:187": "", "dog-older:193": "1.9%", "dog-older:194": "", "dog-older:195": "", "dog-older:594": "15,000", "dog-older:595": "", "dog-older:639": "6.47", "dog-older:640": "", "dog-older:673": "4,000", "dog-older:674": "", "dog-sad:462": "93.75%", "dog-sad:463": "", "dog-sad:464": "", "dog-stop:451": "50,000", "dog-stop:452": "", "dog-stop:496": "13.7", "dog-stop:497": "", "dog-stop:505": "16.2", "dog-stop:506": "", "dog-stop:545": "", "dog-stop:738": "separation-related", "dog-stop:739": "", "dog-stop:815": "", "dog-resemble:135": "mixed-breed", "dog-resemble:136": "", "dog-resemble:408": "follow-up", "dog-resemble:409": "", "dog-resemble:507": "6", "dog-resemble:508": "pack-living", "dog-resemble:509": "", "dog-resemble:653": "long-term", "dog-resemble:654": "", "dog-resemble:166": "", "dog-resemble:449": "", "dog-resemble:571": "", "dog-resemble:746": "", "dog-tail:180": "", "dog-tail:510": "", "dog-tail:629": "", "dog-tail:753": "", "dog-tail:402": "off-center.", "dog-tail:403": "", "dog-tail:406": "twenty twenty-two", "dog-tail:471": "right-side", "dog-tail:472": "", "dog-tail:537": "twenty thirteen", "dog-jealous:200": "twenty-eighteen", "dog-jealous:488": "twenty-fourteen", "dog-jealous:492": "one,", "dog-jealous:538": "pop-up", "dog-jealous:539": "", "dog-jealous:586": "86%", "dog-jealous:587": "", "dog-jealous:757": "two.", "dog-jealous:772": "twenty-fourteen", "dog-jealous:888": "one.", "dog-jealous:909": "one.", "dog-jealous:941": "twenty-twenty-one", "dog-jealous:1031": "jealousy-inducing", "dog-jealous:1032": "", "dog-jealous:885": "", "dog-jealous:1034": "", "dog-your-person:531": "twenty-fifteen", "dog-your-person:718": "twenty-twenty-one", "dog-your-person:722": "one,", "dog-your-person:984": "twenty-twelve", "dog-your-person:1211": "their,", "dog-favorite:142": "y-shaped", "dog-favorite:143": "", "dog-favorite:192": "chowhounds", "dog-favorite:193": "", "dog-favorite:229": "hid", "dog-follows:348": "83%", "dog-follows:349": "", "dog-licks:158": "81%", "dog-licks:159": "", "dog-five-things:289": "one-minute", "dog-five-things:290": "", "dog-five-things:391": "rough-and-tumble", "dog-five-things:392": "", "dog-five-things:393": "", "dog-five-things:404": "separation-related", "dog-five-things:405": "", "dog-five-things:422": "sitting-on-the-floor", "dog-five-things:423": "", "dog-five-things:424": "", "dog-five-things:425": "", "dog-five-things:596": "reward-based", "dog-five-things:597": "", "dog-tilt:185": "43%", "dog-tilt:186": "", "dog-sleep:191": "problem-solving", "dog-sleep:192": "", "dog-sleep:245": "eötvös", "dog-sleep:246": "loránd", "dog-sleep:281": "non-REM", "dog-sleep:282": "", "dog-love:412": "t-shirt", "dog-love:413": "", "dog-love:528": "long-running", "dog-love:529": "", "dog-love:570": "longer-lasting", "dog-love:571": "", "dog-love:585": "long-term", "dog-love:586": "", "dog-gaze:360": "twenty-fifteen", "dog-gaze:364": "azabu", "dog-gaze:375": "thirty", "dog-gaze:381": "thirty", "dog-toys:489": "twenty-twenty-two", "dog-toys:498": "eighty-two", "dog-toys:512": "forty-five", "dog-toys:539": "re-engage", "dog-toys:540": "", "dog-toys:913": "re-engagement", "dog-toys:914": "", "dog-stretch:587": "twenty-sixteen", "dog-zoomies:34": "forty", "dog-climbs:12": "half-watching", "dog-climbs:13": "", "dog-climbs:232": "twenty-thirteen", "dog-climbs:236": "one", "dog-climbs:298": "owner-specific", "dog-climbs:299": "", "dog-climbs:341": "", "dog-belly:59": "belly-up", "dog-belly:60": "", "dog-belly:489": "submission", "dog-belly:497": "twenty-fifteen", "dog-belly:503": "kerri", "dog-belly:513": "dog-dog", "dog-belly:514": "", "dog-belly:527": "medium-sized", "dog-belly:528": "", "dog-belly:533": "thirty-three", "dog-belly:537": "twenty", "dog-belly:546": "two hundred forty-eight", "dog-belly:572": "co-author", "dog-belly:573": "", "dog-belly:626": "one", "dog-belly:634": "two", "dog-belly:641": "three", "dog-belly:668": "one", "dog-belly:698": "two", "dog-belly:712": "three", "dog-yawn:203": "rugaas", "dog-yawn:220": "rugaas", "dog-yawn:332": "rugaas", "dog-yawn:737": "two thousand eight", "dog-yawn:742": "twenty-one", "dog-yawn:744": "twenty-nine", "dog-yawn:747": "seventy-two percent", "dog-yawn:777": "twenty-twenty", "dog-yawn:797": "two hundred fifty-seven", "dog-bathroom:157": "twenty-thirteen", "dog-bathroom:161": "one", "dog-bathroom:208": "twenty-twelve", "dog-bathroom:212": "one", "dog-bathroom:344": "twenty-seventeen", "dog-bathroom:536": "two thousand one", "dog-bathroom:549": "two hundred", "dog-bathroom:555": "two hundred", "dog-lean:36": "weight", "dog-lean:95": "low-key", "dog-lean:96": "", "dog-lean:201": "burch", "dog-lean:450": "burch", "dog-lean:268": "two thousand three", "dog-lean:274": "five", "dog-lean:276": "twenty-four", "dog-lean:828": "nineteen ninety-eight", "dog-lean:833": "fifty-one", "dog-unhappy:998": "one", "dog-trust:742": "ears back,", "dog-trust:743": "eyes", "dog-trust:869": "coren", "dog-trust:907": "8%", "dog-trust:908": "", "dog-trust:919": "peer-reviewed", "dog-trust:920": "", "dog-trust:1073": "one", "dog-trust:252": "fake-out", "dog-trust:253": "", "dog-sleep-spots:719": "twenty-fifteen", "dog-sleep-spots:726": "twelve"};

// ── the scene window ─────────────────────────────────────────────────────────────────────────────────────────────
const BAR = 62; // the source's letterbox
const CH = 1080 - 2 * BAR; // 956: the picture between the bars
const WW = 1080; // the window is full width; its height follows the shot's framing (1040–1800 source px across)
const WCY = 786; // window center
const CAP_Y = 1415; // caption block center (bottom 20 % starts at 1536)

let src = null, small = null, probe = null;
const canvases = () => {
  if (src) return;
  src = document.createElement("canvas");
  src.width = 1920;
  src.height = 1080;
  small = document.createElement("canvas");
  small.width = 32;
  small.height = 18;
  probe = document.createElement("canvas");
  probe.width = 192;
  probe.height = 108;
};

const shotAt = (T, t) => {
  let lo = 0, hi = T.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1;
    if (T[m] <= t) lo = m;
    else hi = m - 1;
  }
  return lo;
};

// where the action is in a shot: horizontal detail + colour, sampled at three moments, window chosen to hold most
const FOCUS = {};
const focusOf = (sh, i, a, b) => {
  const key = `${sh.id}:${i}`;
  if (FOCUS[key] != null) return FOCUS[key];
  const { mod } = SRC[sh.slug];
  const sx = src.getContext("2d");
  const px = probe.getContext("2d");
  const col = new Float64Array(192);
  for (const k of [0.2, 0.5, 0.8]) {
    const t = a + (b - a) * k;
    mod.draw(sx, t, Math.round(t * FPS), { noPills: true, noFade: true });
    px.drawImage(src, 0, 0, 192, 108);
    const d = px.getImageData(0, 7, 192, 94).data; // inside the bars
    for (let y = 0; y < 94; y++)
      for (let x = 1; x < 192; x++) {
        const o = (y * 192 + x) * 4, p = o - 4;
        const g = Math.abs(d[o] - d[p]) + Math.abs(d[o + 1] - d[p + 1]) + Math.abs(d[o + 2] - d[p + 2]);
        col[x] += g;
      }
  }
  const total = col.reduce((a, b) => a + b, 0) || 1;
  // the narrowest window (biggest picture) that still holds most of the detail
  let pick = null;
  for (const cw of [1040, 1180, 1340, 1500]) {
    const win = Math.round((cw / 1920) * 192);
    let best = 960, bestScore = -1, bestRaw = 0;
    for (let c0 = 0; c0 + win <= 192; c0++) {
      let s = 0;
      for (let x = c0; x < c0 + win; x++) s += col[x];
      const cx = ((c0 + win / 2) / 192) * 1920;
      const sc = s * (1 - (0.18 * Math.abs(cx - 960)) / 960); // a gentle pull to the middle
      if (sc > bestScore) (bestScore = sc), (best = cx), (bestRaw = s);
    }
    pick = { cw, cx: clamp(best, cw / 2, 1920 - cw / 2) };
    if (bestRaw / total >= 0.86) break;
  }
  return (FOCUS[key] = pick);
};

// ── captions ─────────────────────────────────────────────────────────────────────────────────────────────────────
const CAP_SIZE = 78;
const CAP_MAX = 860;
const CAP_FONT = `800 ${CAP_SIZE}px "Open Sans"`;
const chunksOf = (sh) => {
  const { WORDS } = SRC[sh.slug];
  const ws = [];
  WORDS.forEach(([w, t], j) => {
    if (inWin(sh, t) && FIX[`${sh.slug}:${j}`] !== "") ws.push({ w: (FIX[`${sh.slug}:${j}`] ?? w).toUpperCase(), t: Math.max(0, toShort(sh, t)), next: j + 1 < WORDS.length ? toShort(sh, WORDS[j + 1][1]) : sh.voice });
  });
  return ws;
};
const CHUNKS = {};
const layout = (x, sh) => {
  if (CHUNKS[sh.id]) return CHUNKS[sh.id];
  x.save();
  x.font = CAP_FONT;
  const space = x.measureText(" ").width;
  const ws = chunksOf(sh).map((w) => ({ ...w, wd: x.measureText(w.w).width }));
  x.restore();
  const out = [];
  let cur = [];
  const width = (arr) => arr.reduce((s, w) => s + w.wd, 0) + space * (arr.length - 1);
  ws.forEach((w, j) => {
    const prev = ws[j - 1];
    const gap = prev ? w.t - prev.t : 0;
    if (cur.length && (cur.length >= 3 || width([...cur, w]) > CAP_MAX || gap > 0.75)) (out.push(cur), (cur = []));
    cur.push(w);
  });
  if (cur.length) out.push(cur);
  out.forEach((c, k) => {
    const wd = width(c);
    let px = 540 - wd / 2;
    c.forEach((w) => ((w.x = px + w.wd / 2), (px += w.wd + space)));
    c.a = c[0].t;
    const lastEnd = Math.min(c[c.length - 1].next, c[c.length - 1].t + 0.9);
    c.b = k + 1 < out.length ? Math.min(out[k + 1][0].t, lastEnd + 0.5) : Math.min(sh.voice, lastEnd + 0.4);
  });
  return (CHUNKS[sh.id] = out);
};
const captions = (x, sh, t) => {
  const cs = layout(x, sh);
  const c = cs.find((c) => t >= c.a - 0.02 && t < c.b);
  if (!c) return;
  const k = E.out(ramp(t, c.a - 0.02, c.a + 0.1));
  x.save();
  x.translate(540, CAP_Y);
  x.scale(0.92 + 0.08 * k, 0.92 + 0.08 * k);
  x.translate(-540, -CAP_Y);
  x.font = CAP_FONT;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineJoin = "round";
  x.letterSpacing = "1px";
  let curJ = -1;
  c.forEach((w, j) => {
    if (t >= w.t - 0.02) curJ = j;
  });
  c.forEach((w, j) => {
    if (j > curJ) return;
    const pop = E.out(ramp(t, w.t - 0.02, w.t + 0.08));
    x.save();
    x.globalAlpha = 0.4 + 0.6 * pop;
    x.lineWidth = 14;
    x.strokeStyle = "rgba(0,0,0,0.92)";
    x.strokeText(w.w, w.x, CAP_Y + 4);
    x.fillStyle = j === curJ ? GOLD : "#ffffff";
    x.fillText(w.w, w.x, CAP_Y + 4);
    x.restore();
  });
  x.restore();
};

// ── the end card ─────────────────────────────────────────────────────────────────────────────────────────────────
const wrap = (x, str, max) => {
  const out = [];
  let line = "";
  str.split(" ").forEach((w) => {
    const next = line ? `${line} ${w}` : w;
    if (line && x.measureText(next).width > max) (out.push(line), (line = w));
    else line = next;
  });
  if (line) out.push(line);
  return out;
};
const card = (x, sh, u) => {
  const bg = x.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#1b2433");
  bg.addColorStop(1, "#0c1018");
  x.fillStyle = bg;
  x.fillRect(0, 0, 1080, 1920);
  const g = x.createRadialGradient(540, 820, 0, 540, 820, 520);
  g.addColorStop(0, "rgba(244,183,72,0.22)");
  g.addColorStop(1, "rgba(244,183,72,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 1080, 1920);
  const k = E.out(ramp(u, 0, 0.45));
  dog(x, { x: 540, y: 1010 + 30 * (1 - k), s: 1.55, sit: 1, rim: WARM, tail: 30 + 28 * Math.sin(u * 13), head: 4 * Math.sin(u * 3), eyes: "happy", look: 0 });
  rect(x, 290, 1012, 500, 6, "rgba(255,255,255,0.12)", 3);
  alpha(x, E.out(ramp(u, 0.15, 0.5)), () => {
    text(x, "FULL VIDEO", 540, 1180, { size: 104, fill: "#ffffff", align: "center", track: 0.02 });
    text(x, "ON THE CHANNEL", 540, 1290, { size: 74, fill: GOLD, align: "center", track: 0.04 });
  });
  alpha(x, 0.85 * E.out(ramp(u, 0.35, 0.75)), () => {
    x.save();
    x.font = `700 40px "Open Sans"`;
    const lines = wrap(x, sh.title, 820);
    x.restore();
    lines.forEach((l, j) => text(x, l, 540, 1390 + j * 54, { size: 40, weight: 700, fill: "#c9d1dc", align: "center" }));
  });
};

// ── the frame ────────────────────────────────────────────────────────────────────────────────────────────────────
export const makeDraw = (sh) => (x, t, frame) => {
  canvases();
  const { mod, T } = SRC[sh.slug];
  x.setTransform(1, 0, 0, 1, 0, 0);
  if (t >= sh.cardAt) {
    card(x, sh, (t - sh.cardAt) * (sh.tight ? 3 : 1));
    const fadeIn = 1 - ramp(t, sh.cardAt, sh.cardAt + (sh.tight ? 0.08 : 0.3));
    if (fadeIn > 0) alpha(x, fadeIn, () => rect(x, 0, 0, 1080, 1920, "#000"));
    return;
  }
  let st = toSrc(sh, t);
  // never show the next shot: hold the last spoken shot's final frame if the window runs past a shot cut
  // (the shot of the last word that starts before wEnd, so a next-section shot that leads its words can't flash in)
  if (sh.tight) { let lw = sh.s0; SRC[sh.slug].WORDS.forEach(([, wt], j) => { if (wt >= sh.s0 && wt < sh.wEnd && FIX[`${sh.slug}:${j}`] !== "") lw = wt; }); const iL = shotAt(T, lw); if (iL + 1 < T.length) st = Math.min(st, T[iL + 1] - 1 / FPS); }
  const i = shotAt(T, st);
  const after = sh.cut && st >= sh.cut[1];
  const a = Math.max(T[i], after ? sh.cut[1] : sh.s0), b = Math.min(i + 1 < T.length ? T[i + 1] : 1e9, sh.cut && !after ? sh.cut[0] : sh.s1);
  const { cw, cx } = focusOf(sh, i, a, b);
  const sx = src.getContext("2d");
  mod.draw(sx, st, Math.round(st * FPS), { noPills: true, noFade: true });
  // blurred, darkened backdrop of the same frame
  // (a plain two-step downscale blur: the canvas blur filter occasionally mis-tiled whole frames in headless Chrome)
  const pr = probe.getContext("2d");
  pr.imageSmoothingEnabled = true;
  pr.imageSmoothingQuality = "high";
  pr.drawImage(src, 0, BAR, 1920, CH, 0, 0, 192, 108);
  const sm = small.getContext("2d");
  sm.imageSmoothingEnabled = true;
  sm.imageSmoothingQuality = "high";
  sm.drawImage(probe, 0, 0, 192, 108, 0, 0, 32, 18);
  x.save();
  x.imageSmoothingEnabled = true;
  x.imageSmoothingQuality = "high";
  const bw = (1920 / 1080) * 1980;
  x.drawImage(small, (1080 - bw) / 2, -30, bw, 1980);
  x.restore();
  rect(x, 0, 0, 1080, 1920, "rgba(6,8,12,0.72)");
  // the scene window
  const sx0 = clamp(cx - cw / 2, 0, 1920 - cw);
  const WH = Math.round((WW * CH) / cw), WY = Math.round(WCY - WH / 2);
  x.save();
  x.shadowColor = "rgba(0,0,0,0.6)";
  x.shadowBlur = 40;
  x.fillStyle = "#000";
  x.fillRect(0, WY, WW, WH);
  x.restore();
  x.drawImage(src, sx0, BAR, cw, CH, 0, WY, WW, WH);
  captions(x, sh, t);
  if (sh.hook) {
    const hk = ramp(t, 0.05, 0.35, E.out);
    x.save();
    x.font = '800 54px "Open Sans"';
    const tw0 = x.measureText(sh.hook).width;
    const hs = Math.min(54, (54 * 940) / tw0); // long hooks shrink to stay inside the frame
    const tw = (tw0 * hs) / 54;
    x.restore();
    alpha(x, hk, () => {
      x.save();
      x.translate(540, 175);
      x.scale(0.9 + 0.1 * hk, 0.9 + 0.1 * hk);
      x.fillStyle = RED;
      x.beginPath();
      x.roundRect(-tw / 2 - 34, -hs * 0.96, tw + 68, hs * 1.85, 22);
      x.fill();
      text(x, sh.hook, 0, hs * 0.37, { size: hs, fill: "#ffffff", align: "center" });
      x.restore();
    });
  }
  // fades: a 0.15 s rise at the top, and into the card
  const open = 1 - ramp(t, 0, 0.15);
  const end = ramp(t, sh.cardAt - (sh.tight ? 0.08 : 0.25), sh.cardAt);
  if (open > 0 || end > 0) alpha(x, Math.max(open, end), () => rect(x, 0, 0, 1080, 1920, "#000"));
};

// sound: the source's effect cues inside the window (the pill tags go with the pills), shifted to start at 0
export const cuesFor = (sh) =>
  SRC[sh.slug].mod.CUES.filter((c) => !c.n.startsWith("tag-") && c.t >= sh.s0 - 0.01 && c.t < sh.s1 - 0.1 && !(sh.cut && c.t >= sh.cut[0] - 0.01 && c.t < sh.cut[1])).map((c) => {
    const t = Math.max(0, +toShort(sh, c.t).toFixed(3));
    const d = c.d ? Math.min(c.d, sh.voice - t) : sh.voice - t + 0.3;
    return { n: c.n, t, g: c.g, d: +d.toFixed(3) };
  });
export const captionText = (sh) => chunksOf(sh).map((w) => w.w).join(" ");
