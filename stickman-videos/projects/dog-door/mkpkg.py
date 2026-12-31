import re,sys
rows=[];sec=None;t=0.0
for l in open('shots.txt'):
  l=l.rstrip('\n')
  if not l.strip(): continue
  if l.startswith('##'): sec=l[3:].strip(); continue
  if l.startswith('#'): continue
  v,p,s=l.split(' | '); d=len(v.split())/3.0
  rows.append(dict(n=len(rows)+1,sec=sec,t=t,v=v,p=p,s=s)); t+=d
def mm(x): return f"{int(x//60)}:{int(x%60):02d}"
def find(prefix): return [r['n'] for r in rows if r['v'].startswith(prefix)][0]
words=sum(len(r['v'].split()) for r in rows)
def span(a,b): return rows[b-1]['t']+len(rows[b-1]['v'].split())/3-rows[a-1]['t']
e=find("In 2015, a team at Emory"); e2=find("It was just their smell")
S=[]
out=[]
W=out.append
W("# V35 package: \"5 Truths About Dogs Who Always Wait by the Door\"\n")
W("**Status:** script package only, for Pod's review. No render. Pod makes the VO and the painted shot images; I cut and render after.  ")
W(f"**Length:** {words} words · {len(rows)} shots · est. {mm(t)} after 1.25x (at the ~3 words/s our V34 VO ran at; the real VO sets the timing).  ")
W("**Alternate titles:** \"5 Truths About Dogs Who Follow You Into Every Room\" · \"6 Truths About Dogs Who Bring You Their Toys\" (this script fits the main title; the alternates would need their own scripts).\n")
W("## Format notes\n")
W("- **Structure:** cinematic hook ending on \"Except one dog\" (shots 1–14, the animated opening is shots 1–5, ~14 s) → setup with 3 everyday examples (following, keys, sweatshirt) → open loops for truth 3 (the paper strip) and truth 4 (the dog who \"knew\") before truth 1 → 5 truths → back to the opening scene → comment question → \"if you want another one like this, it's right here.\"")
W("- **Loss-aversion beats:** \"a dog waiting by the door is not automatically a sad dog\"; \"don't rush past it\"; truth 5's \"it's easy to miss\" + the record-your-dog check.")
W("- **Voice:** one owner addressed as \"you\". The dog in the hook and ending is \"she\". The original lines are mine; the format is borrowed, not the wording.")
W("- **Characters:** OWNER = our blue-hoodie owner, black round head, white dot eyes, white smile (the only face in the video). DOG = our friendly flat tan dog with a red collar. Everyone else (researchers, strangers, neighbours, the parent and toddler in the 1969 test) is a grey faceless figure. Jaytee is a generic scruffy terrier, not a likeness of the real dog. No real people's faces, no logos, no scary medical imagery (the MRI room and the tear-strip test are bright, calm and friendly).")
W("- **Look for every prompt:** warm, painted, cinematic illustrated scene, soft brush texture, flat-shaded characters, filmic lighting, 16:9. Recurring locations so images can be reused: HALL (front hallway, frosted-glass front door, warm lamp, coat hooks, wood floor), STREET (suburban street, rainy blue-hour dusk), LIVING, KITCHEN, BEDROOM (blue sweatshirt on the bed), LAB (bright research room with two chairs and toys), SCANNER (bright, friendly MRI room), PORCH (an English porch window at dusk, for Jaytee), PARK.")
W("- **Stickers:** comic pop-up keyword stickers (bold outline, slight tilt, pop + settle) on the word they name; the sticker column below gives the text. Numbers appear only exactly as spoken.")
W("- **Sound:** no music (or a very low ambient bed if Pod wants one); light ambient only at scene changes (rain on the street, a key in the lock, a car in the driveway, birds in the park).")
W("- **Shot pacing:** a new shot on every sentence pause, ~3 s average; the long title lines (truth cards) can hold 4–5 s.\n")
W("## Fact check and sources\n")
W("| Claim in the script | Source (original paper) |\n|---|---|")
F=[("Ainsworth's Strange Situation test for infants (1969); 1998 Hungarian study ran it on 51 dog-owner pairs; adult dogs show attachment behaviour toward owners (proximity seeking, distress/protest at separation, going to owner on return); later work compares it to infant–parent attachment","Topál, Miklósi, Csányi & Dóka (1998) *J. Comparative Psychology* 112(3):219–229, doi:10.1037/0735-7036.112.3.219 · PubMed 9770312"),
("2013 Vienna study: dogs worked longer on a food puzzle when the owner was present, whether silent or encouraging; an unfamiliar person in the owner's place did not have that effect (\"secure base\")","Horn, Huber & Range (2013) *PLOS ONE* 8(5):e65296"),
("2015 Emory fMRI: 12 awake, unrestrained dogs; 5 scents (self, familiar human, strange human, familiar dog, strange dog); olfactory bulb responded similarly to all; caudate responded most to the familiar human, whose scent came from someone not present; authors caution caudate activity doesn't prove an emotion","Berns, Brooks & Spivak (2015) *Behavioural Processes* 110:37–46 · PubMed 24607363"),
("2022 Japan, *Current Biology*: tear volume (Schirmer tear test strip) rose on reunion with the owner but not with a familiar non-owner; oxytocin solution applied to the eyes raised tear volume; idea came from a researcher's dog tearing up while nursing; tears don't run down like human crying; first such report in dogs","Murata, Nagasawa, Onaka, Kikusui et al. (2022) *Curr. Biol.* 32(16):R869–R870, doi:10.1016/j.cub.2022.07.031 · PubMed 35998592"),
("2015 Japan: mutual gaze between dogs and owners raised oxytocin in owners and in dogs (a loop); hand-raised wolves didn't hold mutual gaze and showed no such rise","Nagasawa et al. (2015) *Science* 348(6232):333–336 · PubMed 25883356"),
("Jaytee, a terrier in north-west England; an Austrian TV test seemed to work; 1998 psychologists filmed him with return times set by a calculator's random number generator and nobody at home knowing; results didn't support psychic detection; the finding was disputed in the journal and answered","Wiseman, Smith & Milton (1998) *British J. Psychology* 89:453–462; Sheldrake's critique (1999) and the authors' reply (University of Hertfordshire archive)"),
("2011 Sweden: dogs with no known separation problems left alone 30 min, 2 h or 4 h; mostly inactive while alone, behaviour didn't change over time; after 2 h and 4 h they greeted more intensely (more physical activity, attention, tail wagging) than after 30 min","Rehn & Keeling (2011) *Applied Animal Behaviour Science* 129:129–135 (tail wagging as summarised in Konok, Dóka & Miklósi 2011)"),
("2020 Finland: more than 13,000 pet dogs (13,715), owner questionnaire; separation-related behaviour in about 5%","Salonen et al. (2020) *Scientific Reports* (2020), doi:10.1038/s41598-020-59837-z"),
("2010 study of 23 dogs with separation problems filmed after owners left: most showed signs within 10 minutes; vocalising was the most common behaviour","Palestrini et al. (2010) *Applied Animal Behaviour Science* 124:61–67"),
("2013: a stranger approached dogs in a threatening way; heart-rate rise was smaller when the owner was present","Gácsi, Maros, Sernkvist, Faragó & Miklósi (2013) *PLOS ONE* 8(3):e58475"),
("Separation-related signs to watch for (pacing, panting, scratching at the door, barking/howling soon after departure); video shows what owners miss; see a vet or qualified behaviour professional","Palestrini et al. (2010); Salonen et al. (2020) discussion; framed as general guidance, no numbers")]
for a,b in F: W(f"| {a} | {b} |")
W("\n**Careful wording (please keep in the VO):** \"may trigger oxytocin\" (truth 3); \"A brain area lighting up doesn't prove exactly what a dog is feeling\" and \"No study has tested the front door itself\" (truth 2); \"Dogs probably don't need a sixth sense\" (truth 4). \"For almost 30 years\" = 1998 to now. The hook's \"6:40\" and \"twenty minutes\" are story details, not statistics.\n")
W("## Script (VO text, by section)\n")
cur=None
for r in rows:
  if r['sec']!=cur:
    cur=r['sec']; W(f"\n**{cur}**\n")
  W(r['v'])
W("\n## Shot list\n")
W("Times are estimates at ~3 words/s; I'll re-time every shot to the real VO with Whisper.\n")
W("| # | Est. | VO | Image prompt (warm painted cinematic illustration, 16:9) | Sticker |\n|---|---|---|---|---|")
cur=None
for r in rows:
  if r['sec']!=cur:
    cur=r['sec']; W(f"| | | **{cur}** | | |")
  W(f"| {r['n']} | {mm(r['t'])} | {r['v']} | {r['p']} | {r['s']} |")
a1=find("Truth number 3."); b1=find("They measured dogs' tears"); c1=find("When the familiar non-owner"); d1=find("To be clear"); f1=find("But it was the first time")
j1=find("In the 1990s"); j2=find("that Jaytee could sense"); jdrop=find("People started to wonder")
p1=find("In a 2010 study"); p2=find("If your dog doesn't"); pdrop=find("The simplest way")
W("\n## 4 Shorts (vertical, cut from the long VO; each opens on a standalone 2-second hook card)\n")
W("| Short | 2-s hook (on screen) | VO | Est. length |\n|---|---|---|---|")
W(f"| 1 | **YOUR DOG'S EYES CHANGE WHEN YOU GET HOME** | \"Your dog's eyes change when you come home.\" (from shot {a1}, without \"Truth number 3.\") + shots {find('So the team used')}–{c1} + {d1}–{f1} | ~{round(3+span(find('So the team used'),c1)+span(d1,f1))} s |")
W(f"| 2 | **THE DOG WHO 'KNEW' YOU WERE COMING** | shots {j1}–{j2}, skipping {jdrop} | ~{round(span(j1,j2)-len(rows[jdrop-1]['v'].split())/3)} s |")
W(f"| 3 | **WHAT YOUR SMELL DOES TO YOUR DOG'S BRAIN** | shots {e}–{e2} | ~{round(span(e,e2))} s |")
W(f"| 4 | **THE 10-MINUTE SIGN** | shots {p1}–{p2}, skipping {pdrop} | ~{round(span(p1,p2)-len(rows[pdrop-1]['v'].split())/3)} s |")
W("\nEach Short ends ~0.5 s after its last word with the end card in the tail, as usual; final lengths come from the real VO (target 30–50 s, hard cap 58 s).\n")
W("## Thumbnail concept: \"DOGS WHO WAIT\"\n")
W("- **Scene (painted, warm cinematic):** dusk hallway seen from inside. Our tan dog sits upright with its back three-quarters to camera, nose toward the frosted-glass front door. Warm headlight glow and the blurred blue-hoodie silhouette of the owner are visible through the glass. Rain streaks, warm lamp behind the dog, strong warm-vs-cool contrast.")
W("- **Text (their template, our brand):** huge stacked white words top-left: **DOGS WHO** / **WAIT...**, with a yellow underline swipe under \"WAIT\". Small red sticker on the door: **NOT BORED**.")
W("- **Readability:** the dog fills the right-centre third; text never crosses the dog; checked at 320×180 once painted. Alt text option: **DOGS WHO WAIT BY THE DOOR**.")
W("- **Brand:** the only figure is our blue-hoodie owner (as a silhouette through the glass); no watermark.\n")
W("## Hand-off\n")
W("1. Pod: VO from the **Script** section (please don't change the hedged lines listed under Fact check), and the painted images from the **Shot list** (one image per shot; reuse a location image where the prompt repeats a location).")
W("2. Me: Whisper the VO, re-time all 221 shots to the words, add the stickers and the animated opening (shots 1–5), sound, end card (LIKE / SUBSCRIBE / WATCH NEXT, right third clear), then the 4 Shorts and the thumbnail, with the usual QC (flash scan, −14 LUFS, true peak, held-frame review).")
open('V35-package.md','w').write('\n'.join(out)+'\n')
print(words,len(rows),mm(t)); print("S1",a1,b1,c1,d1,f1,"S2",j1,j2,jdrop,"S3",e,e2,"S4",p1,p2,pdrop)
