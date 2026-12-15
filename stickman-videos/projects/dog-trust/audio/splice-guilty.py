import numpy as np, soundfile as sf, sys
v,sr=sf.read(sys.argv[1]); c,_=sf.read(sys.argv[2]); out=sys.argv[3]
A,B=int(251.84*sr),int(255.06*sr)
o=v.copy(); o[A:B]=0.0
seg=c[int(1.05*sr):int(3.08*sr)].copy()*10**(-0.44/20)
f=int(0.01*sr); ramp=np.linspace(0,1,f); seg[:f]*=ramp; seg[-f:]*=ramp[::-1]
at=int((252.15-1.12+1.05)*sr)
assert A<at and at+len(seg)<B
o[at:at+len(seg)]+=seg
assert len(o)==len(v)
sf.write(out,o,sr,subtype='PCM_16')
print("placed",round(at/sr,3),"->",round((at+len(seg))/sr,3),"len same",len(o)==len(v))
