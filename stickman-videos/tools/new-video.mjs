#!/usr/bin/env node
// new-video.mjs — start a new Stickman Explainer video in one command:
//   node tools/new-video.mjs <slug> [--seconds 47.6] [--title "Antarctica"]
// --seconds: the voiceover's length + about 0.5 s (or the script's planned length). --title: only used by the optional
// gold title card ("WHAT IF YOU COULD" / "FLY?").
// Creates (never overwrites):
//   src/videos/<slug>/<Name>.tsx     the Remotion wrapper (fonts, photo loading, the canvas stage, voice, cues, SOUND)
//   src/videos/<slug>/<slug>.js      the shots + the shot table S (+ PHOTOS for real images)
//   projects/<slug>/PLAN.md          the plan to fill in (script, facts, beat sheet, image credits, sound) and the QC report
// registers the composition in src/Root.tsx and src/soundtracks.ts (between the @videos markers) and runs the syntax
// check. Then: fill the shot table from words.json, build the shots, check stills.
import fs from "fs";
import path from "path";
import { ROOT, args, pascal, run } from "./lib.mjs";

const o = args(process.argv.slice(2));
const [raw] = o._;
if (!raw || (o.style && o.style !== "stickman")) {
  console.error('usage: node tools/new-video.mjs <slug> [--seconds 47.6] [--title "…"]   (this kit has one style: stickman)');
  process.exit(1);
}
const slug = raw.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
if (!/^[a-z]/.test(slug)) {
  console.error("✗ the slug must start with a letter (e.g. could-fly)");
  process.exit(1);
}
const name = pascal(slug);
const seconds = Number(o.seconds || 40);
const title = o.title || name.replace(/([a-z])([A-Z])/g, "$1 $2");
// the optional title card's two lines: "WHAT IF YOU COULD" / "FLY?"
const words = title.replace(/[?!.]+$/, "").toUpperCase().split(/\s+/);
const payoff = `${words.length > 1 ? words.pop() : words[0]}?`;
const line1 = words.length ? words.join(" ") : "WHAT IF";
const fill = (s) =>
  s
    .replaceAll("__NAME__", name)
    .replaceAll("__SLUG__", slug)
    .replaceAll("__TITLE__", title.replace(/"/g, "'"))
    .replaceAll("__SECONDS__", String(seconds))
    .replaceAll("__TITLE_LINE1__", line1.replace(/"/g, ""))
    .replaceAll("__TITLE_PAYOFF__", payoff.replace(/"/g, ""));
const tpl = (f) => fs.readFileSync(path.join(ROOT, "templates", "stickman", f), "utf8");
const write = (rel, text) => {
  const dst = path.join(ROOT, rel);
  if (fs.existsSync(dst)) {
    console.log(`  kept   ${rel} (exists)`);
    return;
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, text);
  console.log(`  wrote  ${rel}`);
};

write(`src/videos/${slug}/${name}.tsx`, fill(tpl("Video.template.tsx")));
write(`src/videos/${slug}/${slug}.js`, fill(tpl("video.template.js")));
const plan =
  `# ${slug}: "${title}" (Stickman Explainer, about ${seconds} s)\n\n` +
  `Composition \`${name}\` · src/videos/${slug}/ · voice public/videos/${slug}/voice.wav · words projects/${slug}/words.json\n\n` +
  `Deliverable: (mixed MP4 with the voice + effects at −14 LUFS, or picture-only B-roll + an effects track: the user's answer)\n\n` +
  `## Script (the user's voiceover transcribed verbatim, or the approved script; SCRIPT.md / BROLL.md)\n…\n\n` +
  `## Facts (claim · as spoken · source · status ✓ / ⚠; checked <date>)\n| Claim | As spoken | Source | Status |\n|---|---|---|---|\n\n` +
  `## Voice (the user's file, untouched · or the TTS tool, voices, cost: VOICE.md)\n…\n\n` +
  `## Shots (one spoken line = one picture; the table S; times are voice times)\n| # | s | Line | Picture |\n|---|---|---|---|\n| S1 | 0.00 | … | … |\n\n` +
  `## Image credits (download only after the user's yes: file · author · source · licence · size)\n| Shot | File | Author · source | Licence | Size |\n|---|---|---|---|---|\n\n` +
  `## Sound (code-made effects; music only if asked)\n…\n\n## QC\n(filled in after the render: tools/qc.mjs)\n`;
write(`projects/${slug}/PLAN.md`, plan);

// register (idempotent)
const rootF = path.join(ROOT, "src/Root.tsx");
let root = fs.readFileSync(rootF, "utf8");
const id = `V_${slug.replace(/-/g, "_")}`;
if (!root.includes(`./videos/${slug}/${name}"`)) {
  root = root.replace("// @videos-imports", `import * as ${id} from "./videos/${slug}/${name}";\n// @videos-imports`);
  root = root.replace(
    "{/* @videos-compositions */}",
    `<Composition id="${name}" component={${id}.${name}} durationInFrames={${id}.FRAMES} fps={${id}.FPS} width={${id}.WIDTH} height={${id}.HEIGHT} />\n      {/* @videos-compositions */}`,
  );
  fs.writeFileSync(rootF, root);
  console.log(`  registered ${name} in src/Root.tsx`);
}
const stF = path.join(ROOT, "src/soundtracks.ts");
let st = fs.readFileSync(stF, "utf8");
if (!st.includes(`./videos/${slug}/${name}"`)) {
  st = st.replace("// @videos-soundtracks", `export { SOUND as ${name} } from "./videos/${slug}/${name}";\n// @videos-soundtracks`);
  fs.writeFileSync(stF, st);
  console.log(`  registered ${name} in src/soundtracks.ts`);
}
run(process.execPath, [path.join(ROOT, "tools/check.mjs")]);
console.log(`\n✓ ${name} (Stickman Explainer) is ready to build.
  next: follow .claude/skills/stickman-explainer/SKILL.md (+ references/BROLL.md for a voiceover); plan in
        projects/${slug}/PLAN.md, shots in src/videos/${slug}/${slug}.js, then:
        node tools/stills.mjs ${name} out/${slug}/stills-1 auto --sheet`);
