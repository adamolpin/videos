#!/usr/bin/env node
// precheck.mjs — the pre-render checklist for amateur tells (V25+, approved by Adam). Run it on every video before
// the final render, then look at the stills it asks for.
//
//   node tools/precheck.mjs <slug> [--comp <CompositionId>] [--stills]
//
// Automatic checks (from the module's META export):
//   HOOK   a shot that starts in the first 30 s and runs longer than 3.2 s (the hook cuts every 2–3 s)
//   LONG   a shot longer than 5 s with no second beat (b2: false) — needs movement of its own, say why in the shot
//   LATE   a label or kinetic word that lands in the last 0.35 s of its shot (it flashes past)
//   CROWD  two labels / kinetic words whose boxes overlap
//   SPIN   a dog with a large spin, or a flip that toggles every frame on time (cartwheels, flicker)
//   MISS   a label key word that isn't spoken in its shot
// By eye (--stills): one still per shot at its last label landing + 0.3 s, tiled into a sheet, to look for labels on
// faces, empty frames before a key word and glitchy poses. Writes out/precheck/<slug>/.
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { ROOT } from "./lib.mjs";

const a = process.argv.slice(2);
const slug = a.find((v) => !v.startsWith("--") && a[a.indexOf(v) - 1] !== "--comp");
const comp = a.includes("--comp") ? a[a.indexOf("--comp") + 1] : null;
if (!slug) {
  console.error("usage: node tools/precheck.mjs <slug> [--comp <CompositionId>] [--stills]");
  process.exit(1);
}
const mod = await import(path.join(ROOT, "src/videos", slug, `${slug}.js`));
if (!mod.META) {
  console.error(`${slug}.js has no META export (the V25+ engine). Nothing to check.`);
  process.exit(1);
}
const out = [];
const flag = (kind, i, msg) => out.push(`${kind.padEnd(5)} shot ${String(i + 1).padStart(3)} @${mod.META[i].t.toFixed(1)}s  ${msg}`);
const box = (p, big) => {
  const size = big ? (p.o?.study ? 46 : p.o?.size ?? 92) : 34;
  const w = p.str.length * size * (big ? 0.62 : 0.68) + (big && p.o?.study ? 140 : 44);
  const h = big ? (p.o?.study ? 96 : size * 1.4) : size * 1.7;
  return [p.px - w / 2, p.py - h / 2, p.px + w / 2, p.py + h / 2];
};
const hit = (A, B) => A[0] < B[2] && B[0] < A[2] && A[1] < B[3] && B[1] < A[3];
mod.META.forEach((m, i) => {
  if (m.t < 28 && m.d > 3.2 && i > 0) flag("HOOK", i, `${m.d.toFixed(1)} s in the hook (aim 2–3 s): "${m.k}"`);
  if (m.d > 5 && !m.b2) flag("LONG", i, `${m.d.toFixed(1)} s, second beat switched off — make sure it moves`);
  const all = [...m.pills.map((p) => ({ ...p, big: false })), ...m.kt.map((p) => ({ ...p, big: true }))];
  all.forEach((p) => {
    if (p.at > m.d - 0.35) flag("LATE", i, `"${p.str}" lands at ${p.at.toFixed(2)} s of ${m.d.toFixed(2)} s`);
  });
  for (let j = 0; j < all.length; j++) for (let k = j + 1; k < all.length; k++) if (hit(box(all[j], all[j].big), box(all[k], all[k].big))) flag("CROWD", i, `"${all[j].str}" overlaps "${all[k].str}"`);
  const spin = [...m.src.matchAll(/spin:\s*(-?\d+)/g)].map((r) => Math.abs(+r[1]));
  if (spin.some((v) => v > 30)) flag("SPIN", i, `dog spin ${Math.max(...spin)}° (cartwheel risk)`);
  if (/flip:[^,}]*Math\.sin\(t\s*\*/.test(m.src)) flag("SPIN", i, "flip toggles on time (flicker risk)");
});
(mod.MISSING || []).forEach((s) => out.push(`MISS  ${s}`));
const hook = mod.META.filter((m) => m.t < 30);
console.log(`${slug}: ${mod.META.length} shots · hook ${hook.length} shots in 30 s (mean ${(30 / Math.max(1, hook.length)).toFixed(1)} s) · ${mod.META.filter((m) => m.b2).length} second beats · ${mod.META.reduce((s, m) => s + m.kt.length, 0)} kinetic words`);
console.log(out.length ? out.join("\n") : "✓ no automatic flags");
if (a.includes("--stills")) {
  const id = comp || slug;
  const dir = path.join(ROOT, "out/precheck", slug);
  fs.rmSync(dir, { recursive: true, force: true });
  const times = mod.META.map((m) => {
    const last = Math.max(0, ...m.pills.map((p) => p.at), ...m.kt.map((p) => p.at));
    return `${(m.t + Math.min(m.d - 0.1, last + 0.3)).toFixed(2)}s`;
  });
  execFileSync("node", [path.join(ROOT, "tools/stills.mjs"), id, dir, ...times, "--sheet"], { stdio: "inherit" });
  console.log(`look at ${dir}/sheet.jpg: labels on faces, empty frames, glitchy poses`);
}
process.exit(out.some((l) => /^(SPIN|MISS)/.test(l)) ? 2 : 0);
