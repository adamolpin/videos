#!/bin/bash
# QC one finished Short: fix-flashes, flashscan, length, loudness/true peak, tail strip, Whisper first/last words.
cd "$(dirname "$0")/../.."
ID=$1; M=out/$ID/$ID.mp4; Q=out/$ID/qc; mkdir -p $Q
python3 tools/fix-flashes.py $M 2>&1 | tail -1
python3 tools/flashscan.py $M 2>&1 | tail -1
echo "len $(ffprobe -v error -show_entries format=duration -of csv=p=0 $M)"
ffmpeg -nostats -i $M -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E "I:|Peak:"
ffmpeg -v error -y -sseof -0.9 -i $M -vf fps=24,scale=80:-1,tile=22x1 -frames:v 1 $Q/tail.jpg
ffmpeg -v error -y -i $M -vf "select='lt(n\,6)',scale=120:-1,tile=6x1" -frames:v 1 $Q/head.jpg
ffmpeg -v error -y -i $M -vn -ac 1 -ar 16000 $Q/a.wav
uv run -q --with faster-whisper python tools/fw_transcribe.py $Q/a.wav $Q/w.json --language en >/dev/null 2>&1
python3 -c "import json;d=json.load(open('$Q/w.json'));w=[x for s in d['segments'] for x in s['words']];print('first:',''.join(x['word'] for x in w[:7]),'| last:',''.join(x['word'] for x in w[-7:]),'| last end',w[-1]['end'])"
