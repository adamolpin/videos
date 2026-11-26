# Stickman Explainer Kit

> **First time?** Open this folder in Claude Code and type **`set this up`**. The AI checks that Node.js, ffmpeg, uv
> and Remotion are installed, asks you to install anything missing, then renders a 5-second demo.

Animated explainer videos made by your AI agent with code, in one style: the **Stickman Explainer**.
- flat vector figures and a hoodie hero with rim light, in a cinematic 2:1 letterbox
- a picture for every line of your voiceover, cut to your words
- label pills that land on the words, maps, a globe, timelines, rulers
- real photos where they help (a real person, place or discovery), properly licensed and credited
- crisp sound effects, all made in code

Any niche, any topic. Delivered as an **MP4** (1920×1080, mastered to −14 LUFS for YouTube). **Music is composed on
request**: ask for it and the AI writes original music in Python.

## Use it
Talk to the AI in this folder:
> Here's my voiceover (drag the MP3 in). Animate it as a Stickman Explainer, B-roll for every line.

> Use a real photo of the scientist I mention, and real images of the places. Mostly animation though.

> Make a 45-second "what if" explainer: "What if you never needed sleep?" Write the script first.

It transcribes your voiceover, checks the facts, shows you a **beat sheet** (time · line · picture) and then a
**stills sheet**, and exports to `out/` only after your go. Your voiceover is never changed.
- **Demo**: `out/DemoStickman/DemoStickman.mp4` (made at setup).
- **Your taste**: say *"save that"* when a note should apply to every future video.
- **Problems**: say *"run the doctor"*. It lists anything missing, with the command that installs it.
- **How it works**: `HOW-IT-WORKS.md`.

## Third-party software
The kit installs and uses software that belongs to others, each under its own licence: **Remotion** (free for
individuals and companies of up to 3 people; larger companies need a Remotion Company License, see
remotion.dev/license), **Node.js, ffmpeg, uv, Python, numpy, scipy, faster-whisper**, and the **Open Sans** font
(Google Fonts, SIL Open Font License). Photos you add keep their own licences: the AI credits them for you.
