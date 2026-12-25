#!/usr/bin/env python3
"""Convierte la grabacion de una persona en la voz de la que parte Tuga (la de Enzo), para que interpreta.py la trate igual que siempre.
Uso: voz_propia.py <ep> [-v 1|2|3]     Antes: fonemas.py <ep> <grabacion> <modelo>, y direccion.py con la voz N de siempre (f=1.30).   Tarda 1 minuto.
     -v 1: mas natural | 2: intermedia | 3: mas robotica.   Guarda la grabacion en <ep>/voz_mia.wav (y voz_mia_fonemas.json), reescribe voz_original.wav y hace voz.wav y voz.json.
Que hace: 1) timbre: para cada sonido (vocal o consonante, con sus vecinos) busca los 4 de Enzo que mas se parecen y copia su forma; el volumen, a medias. 2) tono: lo baja al de Enzo y exagera la melodia.
3) lo sonoro se vuelve a fabricar con ese timbre (WORLD); eses, pes y tes son las de la grabacion, filtradas. 4) escucha el resultado, lo compara con la voz de «Las doce uvas» y corrige lo que falte.
Igualar solo el color general del micro no basta: la nitidez de Tuga esta en 2,5-3,2 kHz y la de otra persona cae en otro sitio."""
import sys,os,json,shutil,subprocess,numpy as np,parselmouth,soundfile as sf,pyworld as pw; from concurrent.futures import ProcessPoolExecutor; from parselmouth.praat import call; from scipy.signal import butter,sosfiltfilt; from scipy.ndimage import gaussian_filter1d as gs,uniform_filter1d
RA=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); ENZO=RA+'/ep04_desaparecidos'
SR=44100; H=.005; NB=140; fbin=np.linspace(0,SR/2,1025); mel=lambda f:2595*np.log10(1+f/700); FM=700*(10**(np.linspace(mel(30),mel(21500),NB)/2595)-1); VOC='aeiou'
CL=dict([(p,'n') for p in('m','n','gn')]+[(p,'l') for p in('l','ll','y','r','rr')]+[(p,'t') for p in('p','t','k','ch')]+[(p,'d') for p in('b','d','g')]+[(p,'s') for p in('s','z','f','j')]+[(p,p) for p in VOC]+[('#','#')])
def lm(E): # envolvente en dB, 140 bandas mel, suavizada a lo ancho de cada banda
    L=10*np.log10(E+1e-14); return np.array([np.interp(FM,fbin,l) for l in L],np.float32)
def trozo(a): # tono, envolvente y aire de un trozo
    x,i,j,lo,hi=a; y=np.ascontiguousarray(x[max(0,i-22050):j+22050]); f0,t=pw.harvest(y,SR,f0_floor=lo,f0_ceil=hi,frame_period=5.); f0=pw.stonemask(y,f0,t,SR); E=pw.cheaptrick(y,f0,t,SR,f0_floor=71.); A=pw.d4c(y,f0,t,SR,threshold=.5,fft_size=2048); a0=int(round((i-max(0,i-22050))/SR/H)); s=slice(a0,a0+int(round((j-i)/SR/H))); return f0[s],lm(E[s]),lm(np.minimum(A[s],1)**2)/2
def carga(wav,js,lo,hi,guarda=None): # guarda: fichero de build/ para no analizar a Enzo cada vez
    if guarda and os.path.exists(guarda) and os.path.getmtime(guarda)>os.path.getmtime(wav): d=np.load(guarda)
    else:
        x,_=sf.read(wav); x=sosfiltfilt(butter(3,70,'hp',fs=SR,output='sos'),x if x.ndim==1 else x.mean(1)).copy()
        with ProcessPoolExecutor(4) as ex: r=list(ex.map(trozo,[(x,i,min(len(x),i+4*SR),lo,hi) for i in range(0,len(x),4*SR)]))
        d={k:np.concatenate([q[n] for q in r]) for n,k in enumerate(('f0','L','A'))}
        if guarda: os.makedirs(os.path.dirname(guarda),exist_ok=True); np.savez(guarda,**d)
    W=json.load(open(js)); P=[]; fr=[(p,a,b,i,w.get('t')==j) for i,w in enumerate(W) for j,(p,a,b) in enumerate(w['f'])]
    for k,(p,a,b,i,tn) in enumerate(fr):
        pr=fr[k-1][0] if k and a-fr[k-1][2]<.06 else '#'; nx=fr[k+1][0] if k+1<len(fr) and fr[k+1][1]-b<.06 else '#'; P.append((p,a,b,pr,nx,tn))
    return dict(f0=d['f0'],L=d['L'],A=d['A'],P=P)
def limpia_tono(M,x): # solo valen los fotogramas en que dos medidores coinciden; el resto de lo sonoro toma el tono de sus vecinos
    p=parselmouth.Sound(x,SR).to_pitch_ac(time_step=.005,pitch_floor=110,pitch_ceiling=450,voicing_threshold=.45,octave_jump_cost=.6); f=M['f0']; t=np.arange(len(f))*H; q=np.interp(t,p.xs(),p.selected_array['frequency']); v=(f>0)&(q>100); v&=np.abs(12*np.log2(np.maximum(f,1)/np.maximum(q,1)))<1.5
    j=np.where(v)[0]; k=[a for a in j if v[max(0,a-2):a+3].sum()>=4]; o=np.zeros(len(f)); z=np.zeros(len(f),bool); z[k]=1; son=np.zeros(len(f),bool)
    for a,b in frases(M): son[int(a/H):int(b/H)+2]=1
    for p_,a,b,*_ in M['P']:
        if p_ in('p','t','k','s','z','f','ch'): son[int(a/H)+2:int(b/H)-1]=0
    s=(f>0)&(son|z); o[s]=2**np.interp(t[s],t[z],np.log2(f[z])); M['f0']=o; M['ronco']=s&(q<100); return M
def tray(D,k,m,a=None): # trayectoria de un sonido: m muestras repartidas de principio a fin, con un poco de los bordes
    p,a,b=D['P'][k][:3]; q=np.clip((np.linspace(-.12,1.12,m)*(b-a)+a)/H,0,len(D['L'])-1.01); i=q.astype(int); w=(q-i)[:,None]; return D['L'][i]*(1-w)+D['L'][i+1]*w,D['A'][i]*(1-w)+D['A'][i+1]*w
def medias(D): 
    R={}
    for k,p in enumerate(D['P']): R.setdefault(p[0],[]).append(tray(D,k,9)[0][2:7].mean(0))
    return {p:np.mean(v,0) for p,v in R.items()}
def objetivo(M,E,K=4):
    n=len(M['L']); mM,mE=medias(M),medias(E); T=np.zeros((n,NB)); TA=np.zeros((n,NB)); w=np.zeros(n)+1e-9; ref=np.mean([mM[v][20:90].mean() for v in VOC if v in mM])-np.mean([mE[v][20:90].mean() for v in VOC]); el=[]
    for p,a,b,pr,nx,tn in M['P']:
        cand=[]; j0=M['P'].index((p,a,b,pr,nx,tn)); s=tray(M,j0,9)[0]-(mM[p] if p in mM else 0); s=s-s.mean()
        for k,q in enumerate(E['P']):
            if q[0]!=p: continue
            c=0
            for u,v in((pr,q[3]),(nx,q[4])): c+=0 if u==v else .5 if CL[u]==CL[v] else 1.2 if '#' not in(u,v) else 2
            c+=.8*(tn!=q[5])+.7*abs(np.log2((q[2]-q[1])/(b-a))); cand.append((c,k))
        cand=sorted(cand)[:14]; cc=[]
        for c,k in cand: e=tray(E,k,9)[0]-mE[p]; e=e-e.mean(); cc.append((c+.12*np.sqrt(((e-s)[:,12:100]**2).mean()),k))
        cc=sorted(cc)[:K]; m=max(4,int(round((b-a)*1.24/H))); W=np.exp(-np.array([c for c,_ in cc])); W/=W.sum(); t=sum(x*tray(E,k,m)[0] for x,(_,k) in zip(W,cc)); ta=sum(x*tray(E,k,m)[1] for x,(_,k) in zip(W,cc)); i0=int(round((a-.12*(b-a))/H)); u=np.arange(i0,i0+m)*H; r=.012; g=np.clip(np.minimum((u-(a-r))/(2*r),((b+r)-u)/(2*r)),0,1)
        ok=(u>=0)&(u<n*H); I=np.arange(i0,i0+m)[ok]; T[I]+=(g[:,None]*t)[ok]; TA[I]+=(g[:,None]*ta)[ok]; w[I]+=g[ok]; el.append((p,[E['P'][k][3]+p+E['P'][k][4] for _,k in cc]))
    v=w>.05; T[v]/=w[v,None]; TA[v]/=w[v,None]; return T+ref,TA,v,el
def nivel(L): return 10*np.log10((10**(L[:,8:110]/10)).mean(1)+1e-12)
def frases(M):
    F=[]
    for p in M['P']:
        if F and p[1]-F[-1][1]<.25: F[-1][1]=p[2]
        else: F.append([p[1],p[2]])
    return F
def latidos(x,M): # marcas de Praat; donde se le escapan y la voz sigue sonando, se ponen a la distancia del tono
    m,s=marcas(x); g=m[s==1]; o=[]; f=M['f0']; ok=lambda q:f[min(len(f)-1,int(round(q/SR/H)))]
    for a,b in zip(g,g[1:]):
        o.append(a); T=SR/max(ok((a+b)/2),1)
        if b-a>1.6*T and ok(a+(b-a)*.3)>0 and abs(np.log2(ok(a+(b-a)*.3)/max(1,ok(a+(b-a)*.7))))<.09: n=int(round((b-a)/T)); o+=[a+(b-a)*j/n for j in range(1,n)]
    g=np.append(o,g[-1]); M_=[];V_=[]; a=0.
    for q in np.append(g,len(x)):
        if q-a>.0135*SR: e=np.arange(a+176,q-88,176.); M_+=list(e); V_+=[0]*len(e)
        if q<len(x): M_.append(q); V_.append(1)
        a=q
    return np.array(M_),np.array(V_)
def melodia(M,med,k,std=None,suave=0): # tono de cada fotograma (Hz): cada frase, centrada y mas viva
    f=M['f0'].copy(); t=np.arange(len(f))*H; F=[]; 
    for p in M['P']:
        if F and p[1]-F[-1][1]<.25: F[-1][1]=p[2]
        else: F.append([p[1],p[2]])
    v=f>0; l=np.interp(t,t[v],12*np.log2(f[v]/130)); h=np.hanning(9); l=np.convolve(np.pad(l,4,'edge'),h/h.sum(),'valid'); o=l.copy(); g=np.median(np.concatenate([l[(t>=a)&(t<=b)&v] for a,b in F]))
    for a,b in F:
        i=(t>=a-.12)&(t<=b+.12); c=np.median(l[(t>=a)&(t<=b)&v]); d=l[i]-c; d=np.where(d>0,d*k,d*1.1); d=np.where(d<-1.5,-1.5+(d+1.5)*.45,d); o[i]=(c-g)*.8+np.where(d>5.5,5.5+(d-5.5)*.35,d)
    if suave: m=int(suave/H)|1; h=np.hanning(m+2)[1:-1]; o=np.convolve(np.pad(o,m//2,'edge'),h/h.sum(),'valid')
    return 130*2**((o+12*np.log2(med/130))/12),v
def marcas(x): # donde empieza cada latido; en los sonidos sordos y los silencios, una marca cada 4 ms
    s=parselmouth.Sound(x,SR); p=call([s,s.to_pitch_ac(time_step=.005,pitch_floor=90,pitch_ceiling=480,voicing_threshold=.45,octave_jump_cost=.6)],'To PointProcess (cc)'); n=call(p,'Get number of points'); v=np.array([call(p,'Get time from index',i+1) for i in range(n)])*SR
    M=[];V=[]; a=0.
    for i,q in enumerate(np.append(v,len(x))):
        if q-a>.0135*SR: m=np.arange(a+176,q-88,176.); M+=list(m); V+=[0]*len(m)
        if q<len(x): M.append(q); V.append(1)
        a=q
    return np.array(M),np.array(V)
def baja_tono(x,M,f1,v): # latidos enteros de la grabacion, colocados a la distancia del tono nuevo
    m,s=latidos(x,M); n=len(x); o=np.zeros(n+4000); q=np.zeros(n+4000); T=m[0]; t=np.arange(len(f1))*H*SR
    while T<n-600:
        k=int(np.clip(np.searchsorted(m,T),1,len(m)-2)); k=k if m[k]-T<T-m[k-1] else k-1; c=m[k]; L=c-m[k-1] if k else 176; R=m[k+1]-c; so=s[k]
        L,R=(min(L,560),min(R,560)) if so else (300,300); c0=int(round(c)); L,R=int(L),int(R); a,b=max(0,c0-L),min(n,c0+R); u=np.arange(a-c0,b-c0); w=np.where(u<0,.5+.5*np.cos(np.pi*u/L),.5+.5*np.cos(np.pi*u/R)); i=int(round(T))+a-c0; j=int(round(T))+b-c0
        if i>=0: o[i:j]+=x[a:b]*w; q[i:j]+=w*(1-so)
        T+=SR/np.interp(T,t,f1) if so else 176
    return (o/np.maximum(q,1))[:n]
def filtra(x,G): # filtro que cambia con cada fotograma, G en dB (fotograma x banda)
    N=2048; h=220; w=np.hanning(N+1)[:-1]; p=np.pad(x,(N,N)); o=np.zeros(len(p)); q=np.zeros(len(p)); f=np.fft.rfftfreq(N,1/SR); ix=np.clip(np.searchsorted(FM,f),1,NB-1); wt=np.clip((f-FM[ix-1])/(FM[ix]-FM[ix-1]),0,1)
    for i in range(0,len(p)-N,h):
        k=(i-N//2)/(H*SR); k=int(np.clip(round(k),0,len(G)-1)); g=G[k][ix-1]*(1-wt)+G[k][ix]*wt; o[i:i+N]+=np.fft.irfft(np.fft.rfft(p[i:i+N]*w)*10**(g/20))*w; q[i:i+N]+=w*w
    return (o/np.maximum(q,1e-6))[N:N+len(x)]
def aplana(L): return L-nivel(L)[:,None]
def escalones(f1,M,q): # cada silaba, en su nota, y salto rapido a la siguiente (q: 0 nada, 1 del todo)
    if not q: return f1
    l=12*np.log2(f1/130); x=[];y=[]
    for p,a,b,*_ in M['P']:
        if p in VOC: i=slice(int(a/H),int(b/H)+1); m=np.median(l[i]); x+=[a+.012,b-.012 if b-a>.03 else a+.014]; y+=[m,m]
    for a,b in frases(M): # en los silencios, la nota de la frase que toca: nada de llegar resbalando desde la anterior
        k=[j for j,u in enumerate(x) if a<=u<=b]; y0,y1=y[k[0]],y[k[-1]]; x+=[a-.10,b+.10]; y+=[y0,y1]
    j=np.argsort(x,kind='stable'); x=np.array(x)[j]; y=np.array(y)[j]; g=np.interp(np.arange(len(l))*H,x,y); return 130*2**(gs(l*(1-q)+g*q,1.5)/12)
def convierte(x,M,E,cuanto,suave,ap,niv,cons,paso,med=130,k=2.1,corr=None,tope=15,K=4):
    M=dict(M); T,TA,v,_=objetivo(M,E,K); n=len(M['L']); limpia_tono(M,x); T[~v]=M['L'][~v]; TA[~v]=M['A'][~v]
    lu,lt=nivel(M['L']),nivel(T); s=gs(lt-lu,2); s=np.where(v,np.clip(s*niv,-9,9),0) # volumen de cada sonido: parte de la persona, parte de Enzo
    D=aplana(T)-aplana(M['L']); D=gs(D,1.6,axis=0)*cuanto; ent=gs(v.astype(float),3)[:,None]; f1,vo=melodia(M,med,k,suave=suave); f1=escalones(f1,M,paso)
    vz=gs((M['f0']>0).astype(float),1.); vz=np.clip((vz-.5)*4+.5,0,1)
    so_=np.zeros(n); [so_.__setitem__(slice(int((a+.004)/H),int((b-.002)/H)+1),1. if q in 'ptkszfch' else .5) for q,a,b,*_ in M['P'] if q in('p','t','k','s','z','f','ch','b','d','g','j')]; s=s+cons*gs(so_,1.2)
    if corr is not None: D=D+vz[:,None]*corr[0]+(1-vz)[:,None]*corr[1]
    G=np.clip(D,-22,tope); G[:,FM>9000]=np.minimum(G[:,FM>9000],8); G=(G+s[:,None])*ent; y=filtra(baja_tono(x,M,f1,vo),G)
    L=M['L']+(D+s[:,None])*ent; Lb=np.array([np.interp(fbin,FM,l) for l in L]); A=M['A']*(1-cuanto)+TA*cuanto+ap; A=np.clip(np.array([np.interp(fbin,FM,a) for a in A]),-60,0); vv=M['f0']>0; vv=uniform_filter1d(vv.astype(float),3)>.3; A[~vv]=0
    z=pw.synthesize(np.where(vv,f1,0.),np.ascontiguousarray(10**(Lb/10)),np.ascontiguousarray(10**(A/20)),SR,5.)[:len(x)]; z=np.pad(z,(0,len(x)-len(z)))
    w=np.interp(np.arange(len(x)),np.arange(n)*H*SR,vz); w=np.sin(np.pi/2*w); y=z*w+y*np.sqrt(1-w*w) # lo sordo (eses, pes, tes) sale de la grabacion de verdad
    return y/np.abs(y).max()*.9
W2=np.hanning(2048); FR=np.fft.rfftfreq(2048,1/SR); C60=700*(10**(np.linspace(mel(120),mel(14000),60)/2595)-1); BD=[(FR>=C60[max(0,i-1)])&(FR<=C60[min(59,i+1)]) for i in range(60)]
def retrato(p): # espectro medio de lo sonoro y de lo sordo en una voz ya hecha
    x,_=sf.read(p); x=(x if x.ndim==1 else x.mean(1))[:75*SR]; P=parselmouth.Sound(x,SR).to_pitch_ac(time_step=.01,pitch_floor=90,pitch_ceiling=600,voicing_threshold=.5,octave_jump_cost=.6); I=np.arange(0,len(x)-2048,441); X=np.array([np.abs(np.fft.rfft(x[i:i+2048]*W2))**2 for i in I]); e=X.sum(1)+1e-12; v=np.interp((I+1024)/SR,P.xs(),P.selected_array['frequency']>0)>.9
    B=np.array([10*np.log10(X[:,b].mean(1)+1e-12) for b in BD]).T; a=e>np.percentile(e,99)*1e-4; s=B[v&a]; return (s-s[:,5:35].mean(1)[:,None]).mean(0),(B[(~v)&a]-10*np.log10(np.mean(10**(s[:,5:35]/10)))).mean(0)
VERSION={1:dict(cuanto=.8,suave=0,ap=0,niv=.6,cons=4.5,paso=0),2:dict(cuanto=.95,suave=.03,ap=-4,niv=.6,cons=5,paso=.35),3:dict(cuanto=1.,suave=.03,ap=-14,niv=.7,cons=5.5,paso=1.,k=2.0)} # cuanto: timbre de Enzo | ap: menos aire en la voz | paso: cada silaba en su nota fija
if __name__=='__main__':
    a=sys.argv; ep=a[1]; ver=VERSION[int(a[a.index('-v')+1]) if '-v' in a else 2]
    for o,m in(('voz_original.wav','voz_mia.wav'),('voz_fonemas.json','voz_mia_fonemas.json')):
        if not os.path.exists(f'{ep}/{m}'): shutil.copy(f'{ep}/{o}',f'{ep}/{m}')
    x,sr=sf.read(ep+'/voz_mia.wav'); assert sr==SR; M=carga(ep+'/voz_mia.wav',ep+'/voz_mia_fonemas.json',110,520); E=carga(ENZO+'/voz_original.wav',ENZO+'/voz_fonemas.json',60,400,RA+'/build/enzo.npz'); T=[retrato(f'{RA}/{e}/voz.wav') for e in('ep04_desaparecidos','ep02_ojeras')]; corr=None
    for vuelta in range(2):
        y=convierte(x,M,E,corr=corr,**ver); sf.write(ep+'/voz_original.wav',y,SR,subtype='PCM_16'); subprocess.run([sys.executable,RA+'/scripts/interpreta.py',ep],check=True); r=retrato(ep+'/voz.wav'); d=[(T[0][j]+T[1][j])/2-r[j] for j in(0,1)]; print(f'vuelta {vuelta+1}: distancia a Tuga, vocales {np.abs(d[0]).mean():.1f} dB, consonantes sordas {np.abs(d[1]).mean():.1f} dB')
        if corr is None: corr=[.8*np.interp(FM*1.30,C60,gs(np.clip(d[0],-7,7),1.2)),.8*np.clip(np.interp(FM*1.30,C60,gs(np.clip(d[1],-7,7),1.2)),-5,5)]
