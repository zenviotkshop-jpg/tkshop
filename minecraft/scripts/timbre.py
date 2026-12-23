#!/usr/bin/env python3
"""Cambia el timbre y el ritmo de la voz montada sin tocar el original. Guarda la de partida en voz_original.wav/.json la primera vez y siempre parte de ella.
Uso: timbre.py <episodio> <semitonos> <formantes> [velocidad=1] [pausas=1] [melodia=1] [linea_cantada ...] [linea=segundos ...] [-o salida.wav]
semitonos: cuanto sube el tono | formantes: 1.10 = garganta un 10 % mas pequena (mas joven) | pausas: 0.7 = silencios un 30 % mas cortos | melodia: >1 = mas expresiva
velocidad: 0.92 = habla un 8 % mas despacio
linea=segundos: pausa minima despues de esa linea, para los momentos que necesitan aire (un abrazo, un golpe comico)
Las lineas cantadas (p. ej. i5) conservan su nota para que casen con la musica."""
import sys,json,wave,os,shutil,subprocess,numpy as np,parselmouth; from parselmouth.praat import call; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
A=sys.argv[1:]; sal=None
if '-o' in A: i=A.index('-o'); sal=A[i+1]; del A[i:i+2]
ep=A[0]; st,fo=float(A[1]),float(A[2]); N=[]; C=[]; R={}
for a in A[3:]:
    if '=' in a: R[a.split('=')[0]]=float(a.split('=')[1]); continue
    try: N.append(float(a))
    except ValueError: C.append(a)
vel,pau,mel=(N+[1,1,1][len(N):])[:3]
for e in('wav','json'):
    if not os.path.exists(f'{ep}/voz_original.{e}'): shutil.copy(f'{ep}/voz.{e}',f'{ep}/voz_original.{e}')
w=wave.open(f'{ep}/voz_original.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; V=json.load(open(f'{ep}/voz_original.json'))
import alinear; L=alinear.guion(ep); T={}; k=0
for l in L: n=len(l[1].split(' ')); T[l[0]]=(V[k][0],V[k+n-1][1]); k+=n
def cambia(y,tono,mel):
    s=parselmouth.Sound(np.concatenate([np.zeros(int(.1*sr)),y,np.zeros(int(.1*sr))]),sr); p=call(s,'To Pitch',.0,75,350); m=call(p,'Get quantile',0,0,.5,'Hertz')
    z=call(s,'Change gender',75,350,fo,m*tono,mel,1/vel).values[0]; d=int(.1*sr/vel); n=int(len(y)/vel); return np.pad(z,(0,n+d))[d:d+n]
y=cambia(x,2**(st/12),mel)
for c in C:
    a,b=int((T[c][0]-.03)*sr),int((T[c][1]+.04)*sr); z=cambia(x[a:b],1.0,1.0); a=int(a/vel); b=a+len(z); q=int(.01*sr); f=np.ones(b-a); f[:q]=np.linspace(0,1,q); f[-q:]=np.linspace(1,0,q); y[a:b]=y[a:b]*(1-f)+z*f
# ritmo: acorta los silencios de mas de 0,16 s y acelera lo hablado
h=int(.005*sr); e=np.sqrt(np.convolve(x**2,np.ones(441)/441,'same')); son=e[::h]>.004; I=[]; i=0
while i<len(son):
    j=i
    while j<len(son) and son[j]==son[i]: j+=1
    I.append([bool(son[i]),i*h,min(len(x),j*h)]); i=j
J=[]
for s,a,b in I:
    if not s and (b-a)/sr<.16: s=True
    if J and J[-1][0]==s: J[-1][2]=b
    else: J.append([s,a,b])
out=[]; pos=0; X=[0]; Y=[0]
for s,a,b in J:
    if s:
        z=y[int(a/vel):int(b/vel)].copy(); q=min(len(z)//4,int(.003*sr)); z[:q]*=np.linspace(0,1,q); z[-q:]*=np.linspace(1,0,q)
    else: d=(b-a)/sr; g=max([.16+(d-.16)*pau]+[min(d,R[l]) for l in R if a/sr-.12<T[l][1]<b/sr-.05]); z=np.zeros(int((min(d,.12) if a==0 else g)*sr))
    out.append(z); pos+=len(z); X.append(b/sr); Y.append(pos/sr)
y=np.concatenate(out)
# claridad: menos retumbe y mas brillo a partir de 3 kHz
r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f'highpass=f=90,equalizer=f=260:t=q:w=1:g=-2,highshelf=f=3000:g={os.environ.get("BRILLO","5")}','-f','f32le','-'],input=y.astype(np.float32).tobytes(),capture_output=True).stdout; y=np.frombuffer(r,np.float32).astype(float)
W=[[round(float(np.interp(a,X,Y)),3),round(float(np.interp(b,X,Y)),3)] for a,b in V]
y*=.9/np.abs(y).max(); o=wave.open(sal or f'{ep}/voz.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((y*32767).astype(np.int16).tobytes()); o.close(); json.dump(W,open(sal[:-4]+'.json' if sal else f'{ep}/voz.json','w')); print(f'duracion {len(x)/sr:.1f} -> {len(y)/sr:.1f} s')
