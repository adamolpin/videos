#!/usr/bin/env python3
"""fix-flashes.py — replace every flash that flashscan.py finds with the frame just before it (a 1–2 frame hold),
re-encode the picture at CRF 18, copy the audio untouched, then scan again (fails if anything is left).
Usage: fix-flashes.py file.mp4 ...   (files are fixed in place)"""
import os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flashscan import scan

def runs(frames):
    out = []
    for f in frames:
        if out and f == out[-1][1] + 1: out[-1][1] = f
        else: out.append([f, f])
    return out

for path in sys.argv[1:]:
    for attempt in range(3):
        bad, n = scan(path)
        if not bad:
            print(f"{os.path.basename(path)}: clean ({n} frames)"); break
        rs = runs(bad)
        # keep a strip of each flagged frame with its neighbours (before → flagged → after) for a by-eye check
        strips = os.path.join(os.path.dirname(path), "flash-check")
        os.makedirs(strips, exist_ok=True)
        for (a, b) in rs:
            out = os.path.join(strips, f"{os.path.splitext(os.path.basename(path))[0]}-{a}.png")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-vf", f"select=between(n\\,{a - 1}\\,{b + 1}),scale=-2:320,tile={b - a + 3}x1:padding=4",
                            "-vsync", "0", "-frames:v", "1", out], check=False)
        graph, last = "", "[0:v]"
        for k, (a, b) in enumerate(rs):
            graph += f"{last}split[s{k}a][s{k}b];[s{k}a][s{k}b]freezeframes=first={a}:last={b}:replace={a - 1}[v{k}];"
            last = f"[v{k}]"
        tmp = path + ".fix.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-filter_complex", graph[:-1], "-map", last, "-map", "0:a",
                        "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", tmp], check=True)
        os.replace(tmp, path)
        print(f"{os.path.basename(path)}: held frames {bad}")
    else:
        sys.exit(f"{path}: flashes remain after 3 passes")
