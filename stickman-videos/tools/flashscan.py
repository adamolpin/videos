#!/usr/bin/env python3
"""flashscan.py — find 1- and 2-frame flashes in a rendered video, whatever the glitch looks like.
A frame run [i..j] (1–2 frames) is a flash when it differs sharply from the frames on both sides while those two
neighbours match each other: d(prev, next) small, d(prev, run) and d(run, next) large. Real cuts change once and
stay changed, so they never match the pattern. Usage: flashscan.py [--json] file.mp4 ...   (prints frame numbers)"""
import json, subprocess, sys
import numpy as np

def frames(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", "scale=96:170", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, 170, 96).astype(np.float32)

def d(a, b):
    return float(np.abs(a - b).mean())

def scan(path, hi=6.0, ratio=3.0):
    f = frames(path)
    n = len(f)
    bad = set()
    for run in (1, 2):
        for i in range(1, n - run):
            p, q = f[i - 1], f[i + run]
            base = d(p, q)
            inner = min(d(p, f[i]), d(f[i + run - 1], q))
            if inner > hi and inner > ratio * max(base, 0.6):
                bad.update(range(i, i + run))
    return sorted(bad), n

if __name__ == "__main__":
    js = "--json" in sys.argv
    for path in [a for a in sys.argv[1:] if a != "--json"]:
        bad, n = scan(path)
        print(json.dumps(bad) if js else f"{path.split('/')[-1]} {n} {bad}")
