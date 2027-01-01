import json, re, math, sys
from PIL import Image, ImageFilter
import numpy as np
sys.path.insert(0, '.')
from framing import F, RAIN
SHOTDIR = '../../public/videos/dog-door/shots/'
W = json.load(open('words.json'))['words']
LT = json.load(open('/tmp/claude-0/s/591643050538/scratchpad/lt35.json'))
rows = [l.rstrip('\n').split(' | ') for l in open('shots.txt') if l.strip() and not l.startswith('#')]
N = len(rows)
VO_END = 740.75
SECONDS = round(VO_END + 1.6, 2)
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
# fill unmatched line edges
st = [r[1] for r in LT]; en = [r[2] for r in LT]
for i in range(N):
    if st[i] is None: st[i] = en[i-1] + 0.05
    if en[i] is None: en[i] = st[i+1] - 0.05 if i+1 < N else VO_END
# cut points in the pauses
cut = [0.0]
for i in range(1, N):
    gap = st[i] - en[i-1]
    c = en[i-1] + gap * 0.5 if gap > 0.12 else st[i] - 0.06
    cut.append(round(max(cut[-1] + 0.4, min(c, st[i] - 0.02)), 3))
cut.append(SECONDS)
# words per shot (whisper words whose start falls in [cut_i, cut_i+1))
def shot_words(i):
    return [w for w in W if cut[i] - 0.05 <= w['t'] < cut[i+1] - 0.05]
TITLES = {}
for i, (vo, p, s) in enumerate(rows):
    m = re.match(r"Truth number (\d)\.", vo)
    if m: TITLES[i] = int(m.group(1))
    if vo.startswith("Here are 5 truths"): TITLES[i] = 0
SUB = {0: "ABOUT DOGS WHO ALWAYS WAIT BY THE DOOR", 1: "YOUR DOG IS ATTACHED TO YOU", 2: "YOUR SCENT IS A REWARD SIGNAL",
       3: "YOUR DOG'S EYES CHANGE", 4: "YOUR DOG ISN'T PSYCHIC", 5: "WAITING CAN TURN INTO PANIC"}
NUMW = {"1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "51": "fifty", "12": "twelve", "30": "thirty", "10": "ten", "23": "twenty", "13,000": "13000", "5%": "5"}
def trigger(i, txt):
    ws = shot_words(i)
    toks = [t for t in re.split(r"[ ·]+", txt) if norm(t) and norm(t) not in ("the", "a", "of")]
    for t in toks:
        keys = {norm(t), norm(NUMW.get(t, t))}
        for w in ws:
            if norm(w['w']) in keys or (len(norm(t)) > 3 and norm(w['w']).startswith(norm(t)[:5])):
                return round(max(0.15, w['t'] - cut[i] - 0.05), 3)
    return 0.35
def color(txt):
    if txt.startswith("NOT") or txt in ("NEEDY?", "PROTEST", "DISTRESS", "NOBODY WATCHING", "DON'T RUSH", "NOT SUPPORTED", "NO CLUES"): return "red"
    if re.search(r"\d", txt): return "white"
    return "yellow"
def view(fr, t):
    if 'seq' in fr: c, z = fr['seq'][0]; return c, z
    return fr['c0'], fr['z0']
def clampc(c, z):
    h = 0.5 / z
    return (min(max(c[0], h), 1 - h), min(max(c[1], h), 1 - h))
ANCH = {"TL": (400, 170), "TC": (960, 150), "TR": (1520, 170), "BL": (400, 910), "BR": (1520, 910)}
_cache = {}
def busy(fname, c, z, anchors):
    if fname not in _cache:
        im = Image.open(SHOTDIR + fname).convert('L').resize((480, 270))
        g = np.asarray(im.filter(ImageFilter.FIND_EDGES), dtype=float)
        _cache[fname] = (g, np.asarray(im, dtype=float))
    g, lum = _cache[fname]
    c = clampc(c, z)
    out = {}
    for k, (ax, ay) in anchors.items():
        # frame px -> image norm
        ix = c[0] + (ax / 1920 - 0.5) / z; iy = c[1] + (ay / 1080 - 0.5) / z
        hw = 360 / 1920 / z; hh = 100 / 1080 / z
        x0, x1 = int((ix - hw) * 480), int((ix + hw) * 480); y0, y1 = int((iy - hh) * 270), int((iy + hh) * 270)
        x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(480, max(x0 + 2, x1)), min(270, max(y0 + 2, y1))
        L = lum[y0:y1, x0:x1]
        out[k] = g[y0:y1, x0:x1].mean() + 90 * (L < 40).mean() + (8 if k.startswith("B") else 0)
    return out
shots = []
for i, (vo, p, s) in enumerate(rows):
    n = i + 1
    fr = dict(F.get(n, {}))
    if 'seq' not in fr:
        if 'c0' not in fr:
            k = sum(1 for j in range(1, n) if j not in F)
            fr = dict(c0=(.5, .5), z0=1.0, z1=1.07) if k % 2 == 0 else dict(c0=(.5, .5), z0=1.07, z1=1.0)
        fr.setdefault('c1', fr['c0']); fr.setdefault('z1', fr['z0'])
    fname = f"shot_{n:03d}.jpg"
    sh = dict(n=n, f=fname, t0=cut[i], t1=cut[i+1], **{k: v for k, v in fr.items()})
    if n in RAIN: sh['rain'] = 1
    late = cut[i] > SECONDS - 21
    if i in TITLES:
        k = TITLES[i]
        sh['title'] = dict(big="5 TRUTHS" if k == 0 else f"TRUTH #{k}", sub=SUB[k], at=0.1)
        if k == 3: sh['title']['x'] = 700
    elif s.strip() and s.strip() != "WATCH NEXT":
        txt = s.strip()
        anchors = {k: v for k, v in ANCH.items() if not (late and k in ("TR", "BR"))}
        c, z = view(fr, 0)
        sc = busy(fname, c, z, anchors)
        a = min(sc, key=sc.get)
        if n == 219: a = 'TC'
        rot = [-4, 3, -2, 4, -3][n % 5]
        sh['st'] = dict(txt=txt, at=trigger(i, txt), x=anchors[a][0], y=anchors[a][1], rot=rot, col=color(txt), a=a)
    shots.append(sh)
# sound: ambience at scene changes
cues = []
def at(n, dt=0.0): return round(shots[n-1]['t0'] + dt, 3)
for t in (0.0, 3.3, 6.6): cues.append(dict(n="rain", t=t, g=-6))
cues.append(dict(n="rain", t=at(4), g=-14))
cues.append(dict(n="carin", t=at(8, -0.3), g=-6))
def word_t(n, w0):
    for w in shot_words(n-1):
        if norm(w['w']).startswith(w0): return round(w['t'], 3)
    return at(n, 0.3)
cues.append(dict(n="keys", t=word_t(21, "keys"), g=-10))
cues.append(dict(n="lock", t=word_t(216, "lock") - 0.15, g=-8))
for n in (209,): cues += [dict(n="rain", t=at(n), g=-8), dict(n="rain", t=at(n, 3.2), g=-10)]
for n in (64, 202): cues.append(dict(n="dawn", t=at(n), g=-10))
for i in TITLES: cues.append(dict(n="swell", t=round(cut[i] - 0.25, 3) if i else 0.0, g=-14))
cues = [c for c in cues if c['t'] >= 0]
# words (source time) for the Shorts captions
words = [[w['w'], round(w['t'], 3), round(w['end'], 3)] for w in W]
js = "// generated by projects/dog-door/build_timeline.py — do not edit by hand\n"
js += f"export const END_AT = {cut[218]};\nexport const SECONDS = {SECONDS};\nexport const SHOTS = {json.dumps(shots)};\nexport const CUES = {json.dumps(cues)};\nexport const WORDS = {json.dumps(words)};\n"
open('../../src/videos/dog-door/timeline.js', 'w').write(js)
d = [s['t1'] - s['t0'] for s in shots]
print("shots", len(shots), "seconds", SECONDS, "shot dur min/mean/max", round(min(d), 2), round(sum(d) / len(d), 2), round(max(d), 2))
print("short shots <1.2s:", [(s['n'], round(s['t1'] - s['t0'], 2)) for s in shots if s['t1'] - s['t0'] < 1.2])
print("long shots >6s:", [(s['n'], round(s['t1'] - s['t0'], 2)) for s in shots if s['t1'] - s['t0'] > 6])
print("stickers", sum(1 for s in shots if 'st' in s), "anchors", {a: sum(1 for s in shots if s.get('st', {}).get('a') == a) for a in ANCH})
print("cues", len(cues))
