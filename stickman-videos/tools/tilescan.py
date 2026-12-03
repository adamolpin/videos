import subprocess, numpy as np, sys, json
JS='--json' in sys.argv
for f in [a for a in sys.argv[1:] if a!='--json']:
  raw=subprocess.run(["ffmpeg","-v","error","-i",f,"-vf","scale=108:192","-f","rawvideo","-pix_fmt","gray","-"],capture_output=True).stdout
  fr=np.frombuffer(raw,np.uint8).reshape(-1,192,108).astype(int)
  a=fr[:,0:38,:]; b=fr[:,38:76,:]; c=fr[:,76:114,:]; d=fr[:,114:152,:]
  dab=np.abs(a-b).mean(axis=(1,2)); dbc=np.abs(b-c).mean(axis=(1,2)); dcd=np.abs(c-d).mean(axis=(1,2))
  var=a.std(axis=(1,2))
  bad=np.nonzero((dab<3)&(dbc<3)&(dcd<3)&(var>8))[0]
  print(json.dumps([int(b) for b in bad]) if JS else f'{f.split("/")[-1]} {len(fr)} {[int(b) for b in bad]}')
