#!/usr/bin/env python3
"""Cuanto se parece una voz a la de Tuga: huella de hablante de Resemblyzer (256 numeros), calculada con numpy, sin torch. 1 = la misma voz.
Uso: PESOS=<pretrained.pt> parecido.py <voz.wav>...     Los pesos vienen dentro del paquete: pip download Resemblyzer --no-deps, abrir el .whl como zip, resemblyzer/pretrained.pt.
Referencia: Tuga consigo misma, en trozos de 11 s, 0,95-0,98; la grabacion de otra persona sin tocar, 0,66. Diferencias de menos de 0,01 son azar. Mide a quien suena, no si suena bien ni si se entiende (para eso, oye.py)."""
import os,pickle,struct,sys,numpy as np,librosa,soundfile as sf,warnings; warnings.filterwarnings('ignore')
P=os.environ.get('PESOS','pretrained.pt'); RA=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def pesos():
    f=open(P,'rb'); T={'FloatStorage':'<f4','LongStorage':'<i8','DoubleStorage':'<f8'}; ST={}
    class V:
        def __init__(s,k,o,sh,st): s.a=(k,o,sh,st)
    class U(pickle.Unpickler):
        def find_class(s,m,n):
            if n in T: return n
            if n in('_rebuild_tensor_v2','_rebuild_tensor'): return lambda st,o,sh,sr,*_:V(st,o,sh,sr)
            if n in('_rebuild_parameter',): return lambda d,*_:d
            if (m,n)==('collections','OrderedDict'): import collections; return collections.OrderedDict
            raise pickle.UnpicklingError((m,n))
        def persistent_load(s,i): _,t,k,_,n,_=(i+(None,)*6)[:6]; ST[k]=(T[t],n); return k
    U(f).load(); U(f).load(); U(f).load(); O=U(f).load(); K=pickle.Unpickler(f).load(); D={}
    for k in K: n=struct.unpack('<q',f.read(8))[0]; d=np.dtype(ST[k][0]); D[k]=np.frombuffer(f.read(n*d.itemsize),d)
    R={}
    for k,v in O['model_state'].items():
        s,o,sh,st=v.a; R[k]=np.lib.stride_tricks.as_strided(D[s][o:],sh,[x*4 for x in st]).copy() if sh else D[s][o]
    return R
W=None
def huella(m): # m: trozos x 160 x 40
    global W
    W=W or pesos(); x=m
    sg=lambda z:1/(1+np.exp(-z))
    for l in range(3):
        a,b,c,d=[W[f'lstm.{n}_l{l}'] for n in('weight_ih','weight_hh','bias_ih','bias_hh')]; h=np.zeros((len(x),256),np.float32); C=h.copy(); o=np.zeros((*x.shape[:2],256),np.float32); xi=x@a.T+c+d
        for t in range(x.shape[1]): g=xi[:,t]+h@b.T; i,f,u,q=np.split(g,4,1); C=sg(f)*C+sg(i)*np.tanh(u); h=sg(q)*np.tanh(C); o[:,t]=h
        x=o
    e=np.maximum(0,x[:,-1]@W['linear.weight'].T+W['linear.bias']); return e/np.linalg.norm(e,axis=1,keepdims=True)
def trozos(p,ini=0,dur=None,paso=.4,vel=1.): # huellas de ventanas de 1,6 s, sin silencios largos
    x,sr=sf.read(p) if isinstance(p,str) else p; x=x if x.ndim==1 else x.mean(1); x=x[int(ini*sr):int((ini+dur)*sr) if dur else None]; y=librosa.resample(x.astype(np.float32),orig_sr=int(sr*vel),target_sr=16000)
    e=np.sqrt(np.convolve(y**2,np.ones(480)/480,'same')); k=e>e.max()*.02; k=np.convolve(k,np.ones(2880),'same')>0; y=y[k]; y=y/np.sqrt((y**2).mean())*10**(-30/20)
    m=librosa.feature.melspectrogram(y=y,sr=16000,n_fft=400,hop_length=160,n_mels=40).T.astype(np.float32); I=range(0,max(1,len(m)-160),int(paso*100)); return huella(np.array([m[i:i+160] if len(m)>=160 else np.pad(m,((0,160-len(m)),(0,0))) for i in I]))
def media(e): v=e.mean(0); return v/np.linalg.norm(v)
if __name__=='__main__':
    T4=trozos(RA+'/ep04_desaparecidos/voz.wav',0,120); T2=trozos(RA+'/ep02_ojeras/voz.wav',0,100); R=media(np.concatenate([T4,T2]))
    n=len(T4)//11; print('Tuga consigo misma, trozos de 11 s:',[round(float(media(T4[i:i+22])@media(T2)),3) for i in range(0,len(T4)-22,44)],'ep02 con ep04',round(float(media(T2)@media(T4)),3))
    for p in sys.argv[1:]: e=trozos(p); print(f"{'/'.join(p.split('/')[-3:]):36s} parecido a Tuga {media(e)@R:.3f}")
