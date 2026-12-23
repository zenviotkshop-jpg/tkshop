"""Cambio de tono y de ritmo sin sonido metalico. El PSOLA normal repite pulsos identicos al subir el tono o alargar (en la version B, casi la mitad): eso suena a maquina.
Aqui cada pulso nuevo se mezcla entre los dos reales mas cercanos, el soplo agudo se toma de pulsos vecinos al azar (nunca dos copias seguidas), las consonantes no se estiran
y se conservan las irregularidades de la voz original (no se redibuja el tono: se multiplica)."""
import numpy as np,parselmouth; from parselmouth.praat import call; from scipy.signal import butter,sosfiltfilt,savgol_filter
def marcas(y,sr,fmin=80,fmax=400,metodo='praat'): # instantes de cada pulso de las cuerdas vocales -> lista de tramos sonoros
    if metodo=='reaper':
        import pyreaper; z=(np.clip(y/np.abs(y).max()*.9,-1,1)*32767).astype(np.int16); t,v,*_=pyreaper.reaper(z,sr,minf0=fmin,maxf0=fmax,do_high_pass=True,do_hilbert_transform=False); e=t[v==1]
    else: s=parselmouth.Sound(y,sr); p=s.to_pitch_ac(time_step=.005,pitch_floor=fmin,pitch_ceiling=fmax,very_accurate=True,voicing_threshold=.4,octave_jump_cost=.7,voiced_unvoiced_cost=.2); q=call([s,p],'To PointProcess (cc)'); n=call(q,'Get number of points'); e=np.array([call(q,'Get time from index',i+1) for i in range(n)])
    c=np.flatnonzero(np.diff(e)>1/fmin*1.15)+1; return [g for g in np.split(e,c) if len(g)>=4]
def afina(y,sr,T): # corrige cada marca para que los pulsos encajen entre si (quita el temblor que mete el propio detector)
    lo=sosfiltfilt(butter(2,1100,'lp',fs=sr,output='sos'),y); R=[]
    for g in T:
        g=g.copy()
        for i in range(1,len(g)):
            P=g[i]-g[i-1]; h=int(.55*P*sr); a=int(round(g[i-1]*sr)); b=int(round(g[i]*sr)); m=max(2,int(.06*P*sr))
            if a-h<0 or b+h+m+2>len(y): continue
            r=lo[a-h:a+h]; C=np.array([(r@lo[b+d-h:b+d+h])/np.sqrt((lo[b+d-h:b+d+h]**2).sum()+1e-12) for d in range(-m,m+1)]); k=int(C.argmax())
            f=0. if k in(0,2*m) else .5*(C[k-1]-C[k+1])/(C[k-1]-2*C[k]+C[k+1]-1e-15); g[i]+=.7*((b+k-m+f)/sr-g[i])
        R.append(g)
    return R
def _frac(z,c,a,b): # trozo de z alrededor de c (segundos*sr, con decimales) de -a a +b muestras
    i=int(np.floor(c)); f=c-i; j=np.arange(i-a,i+b+1); j=np.clip(j,0,len(z)-2); return z[j]*(1-f)+z[j+1]*f
def cambia(y,sr,G,beta,T,corte=4000,semilla=3,mezcla=True,fija=None,vivo=1.): # G=(tiempos de y, tiempos de salida) creciente; beta(t)=cuanto sube el tono; fija(t)=Hz exactos de salida (0 = no fijar); vivo=cuanto se conserva del temblor natural de la garganta
    rng=np.random.default_rng(semilla); gx,gy=G; fw=lambda u:np.interp(u,gx,gy); bk=lambda t:np.interp(t,gy,gx); N=int(gy[-1]*sr)+sr//10; o=np.zeros(N); W=np.zeros(N)
    lo=sosfiltfilt(butter(4,corte,'lp',fs=sr,output='sos'),y); hi=y-lo; dup=[0,0]
    def pon(t,g,w,a):
        c=t*sr; i=int(np.floor(c)); f=c-i; k=i-a; 
        if k<1 or k+len(g)+1>=N: return
        g2=np.zeros(len(g)+1); g2[:-1]+=g*(1-f); g2[1:]+=g*f; o[k:k+len(g2)]+=g2; W[k:k+len(w)]+=w
    def ventana(a,b): return np.concatenate([.5-.5*np.cos(np.pi*np.arange(1,a+1)/(a+1)),[1.],.5+.5*np.cos(np.pi*np.arange(1,b+1)/(b+1))])
    # sordo y silencio: granos de 10 ms
    H=.005; h=int(H*sr); w=ventana(h-1,h-1); son=np.zeros(int(len(y)/sr*1000)+2,bool)
    for g in T: son[int(g[0]*1000)+3:max(int(g[0]*1000)+3,int(g[-1]*1000)-2)]=True
    for t in np.arange(H,gy[-1]-H,H):
        u=float(bk(t)); 
        if son[min(len(son)-1,int(u*1000))]: continue
        e=(bk(t+.002)-bk(t-.002))/.004; j=0 if abs(e-1)<.02 else rng.uniform(-.002,.002); pon(t,_frac(y,(u+j)*sr,h-1,h-1)*w,w,h-1)
    for g in T:
        P=np.diff(g); n=len(g); t=float(fw(g[0])); fin=float(fw(g[-1])); k_=np.hanning(9)[1:-1]; Q=np.convolve(np.pad(P,3,'edge'),k_/k_.sum(),'valid') if n>6 else P; tem=(g-savgol_filter(g,7,2))*vivo if n>6 else g*0; ant=[] # Q: tono sin temblor; tem: cuanto se adelanta o se atrasa cada pulso de verdad
        while t<=fin+1e-4:
            u=float(bk(t)); k=int(np.clip(np.searchsorted(g,u,'right')-1,0,n-2)); q=float(np.clip((u-g[k])/P[k],0,1)); p=float(np.interp(u,(g[1:]+g[:-1])/2,Q)); a=b=int(min(p*1.02,.013)*sr); w=ventana(a,b)
            if mezcla: z=_frac(lo,g[k]*sr,a,b)*(1-q)+_frac(lo,g[k+1]*sr,a,b)*q
            else: z=_frac(lo,g[k+(q>.5)]*sr,a,b)
            c=k+(rng.random()<q); dup[0]+=1
            if c in ant: V=[v for v in(k-1,k,k+1,k+2) if 0<=v<n and v not in ant] or [c]; c=V[rng.integers(len(V))]; dup[1]+=1 # ni el ultimo ni el penultimo: si van alternados, la voz sale aspera
            ant=[*ant[-1:],c]; z=z+_frac(hi,g[c]*sr,a,b); pon(t+(tem[k]*(1-q)+tem[k+1]*q)/max(1,float(beta(u))),z*w,w,a); hz=float(fija(u)) if fija else 0; t+=1/hz if hz>0 else p/float(beta(u))
    r=np.where(W>.05,o/np.maximum(W,.05),0); return r[:int(gy[-1]*sr)],dup
