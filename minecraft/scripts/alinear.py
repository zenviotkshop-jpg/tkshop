#!/usr/bin/env python3
"""Coloca cada palabra del guion en su segundo dentro de una grabacion.
Uso: alinear.py <episodio> <audio> [velocidad]      -> <episodio>/voz.wav y <episodio>/voz.json
Lee el guion con una voz de ordenador (espeak-ng), compara las dos lecturas (DTW sobre MFCC) y pasa los tiempos a la grabacion.
Despues ajusta los silencios entre frases a las pausas que piden los planos."""
import sys,os,json,subprocess,tempfile,re,io,wave
import numpy as np, librosa
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import uniform_filter1d
SR=44100; R=16000; HOP=320
def guion(ep):
    js="import {LINEAS} from '%s/guion.js';console.log(JSON.stringify(LINEAS))"%os.path.abspath(ep)
    f=os.path.join(tempfile.mkdtemp(),'g.mjs'); open(f,'w').write(js)
    return json.loads(subprocess.check_output(['node',f]))
def abre(ruta,sr,filtro='anull'):
    b=subprocess.check_output(['ffmpeg','-v','error','-i',ruta,'-ac','1','-ar',str(sr),'-af',filtro,'-f','f32le','-']); return np.frombuffer(b,np.float32).astype(np.float64)
def dice(w,voz='es',vel=165):
    b=subprocess.run(['espeak-ng','-v',voz,'-s',str(vel),'--stdout',w],capture_output=True).stdout
    v=wave.open(io.BytesIO(b[:4]+b'\xff\xff\xff\x7f'+b[8:])); sr=v.getframerate(); x=np.frombuffer(b[44:],np.int16)/32768
    x=librosa.resample(x,orig_sr=sr,target_sr=R); i=np.flatnonzero(np.abs(x)>.01); return x[i[0]:i[-1]+1] if len(i) else np.zeros(800)
def rasgos(x):
    m=librosa.feature.mfcc(y=x,sr=R,n_mfcc=14,n_fft=800,hop_length=HOP,n_mels=40,fmax=7000)
    m=np.vstack([m[0:1]*.6,m[1:]]); d=librosa.feature.delta(m,width=5); f=np.vstack([m,d*1.5]); return (f-f.mean(1,keepdims=True))/(f.std(1,keepdims=True)+1e-6)
def activa(x,sr): # energia suavizada en dB respecto al nivel de la voz, cada 5 ms
    h=int(sr*.005); n=len(x)//h; e=np.sqrt((x[:n*h].reshape(n,h)**2).mean(1)+1e-12); e=uniform_filter1d(e,3); return 20*np.log10(e/np.percentile(e,90)),h/sr
def alinea(x,L):
    P=[(i,re.sub(r'\*!?|[~|]','',w)) for i,l in enumerate(L) for w in l[1].split(' ')]
    with ThreadPoolExecutor(8) as ex: S=list(ex.map(lambda p:dice(re.sub(r'[«»¡!¿?.,:]','',p[1])),P))
    ref=[np.zeros(int(R*.1))]; M=[]; t=.1
    for k,((i,w),s) in enumerate(zip(P,S)):
        g=.30 if k+1<len(P) and P[k+1][0]!=i else .22 if w.endswith('...') else .14 if re.search(r'[.,:!?»]$',w) else 0
        M.append((t,t+len(s)/R)); ref+=[s,np.zeros(int(R*g))]; t+=len(s)/R+int(R*g)/R
    y=np.concatenate(ref); rng=np.random.default_rng(1); y=y+rng.standard_normal(len(y))*3e-4; x=x/np.abs(x).max()*.8+rng.standard_normal(len(x))*3e-4
    A,B=rasgos(y),rasgos(x); _,wp=librosa.sequence.dtw(A,B,metric='cosine',step_sizes_sigma=np.array([[1,1],[0,1],[1,0]]),weights_mul=np.array([1.,1.05,1.05])); wp=wp[::-1]
    f=lambda t:np.interp(t*R/HOP,*(lambda u:(u,[wp[wp[:,0]==q,1].mean() for q in u]))(np.unique(wp[:,0])))*HOP/R
    a=f(np.array([m[0] for m in M])); b=f(np.array([m[1] for m in M])); return P,a,b
def pule(x,sr,P,a,b): # pega el principio y el final de cada tramo hablado a la energia real
    e,h=activa(x,sr); hab=e>-34; T=[]; i=0
    while i<len(hab):
        if hab[i]:
            j=i
            while j<len(hab) and (hab[j] or hab[j:j+14].any()): j+=1
            if (j-i)*h>.05: T.append((i*h,j*h))
            i=j
        else: i+=1
    ini=np.array([t[0] for t in T]); fin=np.array([t[1] for t in T]); a,b=a.copy(),b.copy()
    # cada tramo de voz empieza donde empieza la palabra mas cercana, y termina donde termina la anterior
    for s in range(len(T)):
        k=np.argmin(np.abs(a-ini[s]))
        if abs(a[k]-ini[s])<.35: a[k]=ini[s]
        k=np.argmin(np.abs(b-fin[s]))
        if abs(b[k]-fin[s])<.35: b[k]=fin[s]
    for k in range(1,len(a)): a[k]=max(a[k],a[k-1]+.05)
    for k in range(len(a)): b[k]=max(a[k]+.05,b[k] if k+1==len(a) else min(b[k],a[k+1]))
    return a,b,T
def monta(x,sr,L,P,a,b,entrada=.12): # recorta o alarga los silencios entre frases
    out=[np.zeros(int(sr*entrada))]; na,nb=a.copy(),b.copy(); pos=entrada; I=[p[0] for p in P]; n=len(L); C=[]
    for i in range(n):
        k0=I.index(i); k1=len(I)-1-I[::-1].index(i); C.append((k0,k1))
    for i,(k0,k1) in enumerate(C):
        g0=.03 if i==0 or a[k0]-b[k0-1]>.07 else (a[k0]-b[k0-1])/2; g1=.05 if i==n-1 or a[C[i+1][0]]-b[k1]>.11 else max(0,(a[C[i+1][0]]-b[k1])/2)
        s0,s1=max(0,a[k0]-g0),min(len(x)/sr,b[k1]+g1); y=x[int(s0*sr):int(s1*sr)].copy(); q=min(len(y)//2,int(sr*.006)); y[:q]*=np.linspace(0,1,q); y[-q:]*=np.linspace(1,0,q)
        na[k0:k1+1]+=pos-s0; nb[k0:k1+1]+=pos-s0; out.append(y); pos+=len(y)/sr
        if i<n-1:
            real=a[C[i+1][0]]-b[k1]; quiere=L[i][2] if len(L[i])>2 else .3; g=np.clip(real,quiere*.85,quiere+.18) if real>.07 else real; z=max(0,g-g1-(.03 if real>.07 else real/2)); out.append(np.zeros(int(sr*z))); pos+=int(sr*z)/sr
    return np.concatenate(out),na,nb
def hace(ruta,L,vel=1.0):
    x=abre(ruta,SR,f'highpass=f=60,atempo={vel}'); xr=librosa.resample(x,orig_sr=SR,target_sr=R); P,a,b=alinea(xr,L); a,b,T=pule(x,SR,P,a,b); return x,P,a,b,T
if __name__=='__main__':
    ep=sys.argv[1]; L=guion(ep); x,P,a,b,T=hace(sys.argv[2],L,float(sys.argv[3]) if len(sys.argv)>3 else 1.0); y,na,nb=monta(x,SR,L,P,a,b)
    o=wave.open(f'{ep}/voz.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(y/np.abs(y).max()*.9,-1,1)*32767).astype(np.int16).tobytes()); o.close()
    json.dump([[round(float(p),3),round(float(q),3)] for p,q in zip(na,nb)],open(f'{ep}/voz.json','w'))
    print(f'palabras {len(P)} | grabacion {len(x)/SR:.1f} s -> montada {len(y)/SR:.1f} s'); d=nb-na; r=[(P[k][1],round(float(na[k]),2),round(float(d[k]),2)) for k in range(len(P)) if d[k]<.06 or d[k]>1.3]; print('para revisar:',r)
    hab=activa(y,SR); hab,h=hab[0]>-34,hab[1]; mudas=[P[k][1] for k in range(len(P)) if hab[int(na[k]/h):max(int(na[k]/h)+1,int(nb[k]/h))].mean()<.2]; print('OJO, PALABRAS QUE NO SUENAN (mira si la grabacion esta cortada):',mudas) if mudas else print('todas las palabras tienen sonido')
