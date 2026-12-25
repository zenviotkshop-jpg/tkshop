#!/usr/bin/env python3
"""Convierte la grabacion de una persona en la voz de la que parte Tuga (la de Enzo), para que interpreta.py la trate igual que siempre.
Uso: voz_propia.py <ep>     Antes: fonemas.py <ep> <grabacion> <modelo>, y direccion.py con la voz N de siempre (f=1.30).   10 s de voz tardan medio minuto.
     Guarda la grabacion en <ep>/voz_mia.wav (y voz_mia_fonemas.json), reescribe voz_original.wav y voz_fonemas.json y hace voz.wav y voz.json.
La persona pone que se dice, la entonacion y las pausas; el sonido de cada silaba es el de Enzo, sacado de sus dos narraciones (ep04 y ep02):
1) elige: para cada sonido, el de Enzo que mejor encaja con sus vecinos, con premio a los que ya iban seguidos en su grabacion (cuantas menos uniones, mejor); fuera los que tienen la voz rota.
2) alinea: cada instante de la persona con el instante de Enzo que le toca. De ahi salen el timbre y parte del ritmo.
3) melodia: el tono de la persona, bajado al de Enzo y mas vivo, sin caidas bruscas; donde Enzo ya dijo esas palabras («En este pueblo»), tambien su entonacion.
4) late: lo sonoro se construye con latidos de verdad de Enzo (fabricarlos con WORLD suena mas liso y se parece menos); si en algun instante se rompe, ahi entra WORLD.
5) escucha el resultado, lo compara con la voz de los videos anteriores y corrige el color que falte, tres veces."""
import sys,os,json,shutil,subprocess,numpy as np,parselmouth,soundfile as sf,pyworld as pw; from concurrent.futures import ProcessPoolExecutor; from parselmouth.praat import call; from scipy.signal import butter,sosfiltfilt; from scipy.ndimage import gaussian_filter1d as gs,uniform_filter1d,distance_transform_edt
RA=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); ENZO=RA+'/ep04_desaparecidos'
SR=44100; H=.005; NB=140; fbin=np.linspace(0,SR/2,1025); mel=lambda f:2595*np.log10(1+f/700); FM=700*(10**(np.linspace(mel(30),mel(21500),NB)/2595)-1); VOC='aeiou'
CL=dict([(p,'n') for p in('m','n','gn')]+[(p,'l') for p in('l','ll','y','r','rr')]+[(p,'t') for p in('p','t','k','ch')]+[(p,'d') for p in('b','d','g')]+[(p,'s') for p in('s','z','f','j')]+[(p,p) for p in VOC]+[('#','#')])
AJUSTE=dict(cuanto=.93,med=124,k=3.6,niv=.8,cons=1.5,ritmo=.6,junta=1.5,copia=.7,freno=.3,mic=.6) # cuanto: timbre de Enzo | med: tono medio (Hz, antes de la cinta) | k: viveza de la melodia | niv: volumen de cada sonido como el de Enzo | cons: dB de mas en las consonantes | ritmo: 0 el de la persona, 1 el de Enzo | junta: castigo a cada union | copia: entonacion de Enzo donde ya dijo esas palabras | freno: semitonos por fotograma que puede correr el tono | mic: temblor natural del tono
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
def nivel(L): return 10*np.log10((10**(L[:,8:110]/10)).mean(1)+1e-12)
def frases(M):
    F=[]
    for p in M['P']:
        if F and p[1]-F[-1][1]<.25: F[-1][1]=p[2]
        else: F.append([p[1],p[2]])
    return F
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
def filtra(x,G): # filtro que cambia con cada fotograma, G en dB (fotograma x banda)
    N=2048; h=220; w=np.hanning(N+1)[:-1]; p=np.pad(x,(N,N)); o=np.zeros(len(p)); q=np.zeros(len(p)); f=np.fft.rfftfreq(N,1/SR); ix=np.clip(np.searchsorted(FM,f),1,NB-1); wt=np.clip((f-FM[ix-1])/(FM[ix]-FM[ix-1]),0,1)
    for i in range(0,len(p)-N,h):
        k=(i-N//2)/(H*SR); k=int(np.clip(round(k),0,len(G)-1)); g=G[k][ix-1]*(1-wt)+G[k][ix]*wt; o[i:i+N]+=np.fft.irfft(np.fft.rfft(p[i:i+N]*w)*10**(g/20))*w; q[i:i+N]+=w*w
    return (o/np.maximum(q,1e-6))[N:N+len(x)]
def aplana(L): return L-nivel(L)[:,None]
def junta(A,B): # dos grabaciones de Enzo como una sola
    n=len(A['L']); d=n*H; return dict(f0=np.concatenate([A['f0'],B['f0']]),L=np.concatenate([A['L'],B['L']]),A=np.concatenate([A['A'],B['A']]),P=A['P']+[(p,a+d,b+d,*r) for p,a,b,*r in B['P']])
def enzo(): # sus dos narraciones: analisis y onda con la marca de cada latido (todo se guarda en build/)
    D=[carga(f'{RA}/{e}/voz_original.wav',f'{RA}/{e}/voz_fonemas.json',60,400,f'{RA}/build/{g}.npz') for e,g in(('ep04_desaparecidos','enzo'),('ep02_ojeras','enzo2'))]; y=[sf.read(f'{RA}/{e}/voz_original.wav')[0] for e in('ep04_desaparecidos','ep02_ojeras')]; a=np.zeros(int(len(D[0]['f0'])*H*SR)); q=min(len(a),len(y[0])); a[:q]=y[0][:q]
    E=junta(*D); w=sosfiltfilt(butter(3,70,'hp',fs=SR,output='sos'),np.concatenate([a,y[1]])).copy(); f=RA+'/build/enzo_latidos.npz'
    if os.path.exists(f) and os.path.getmtime(f)>max(os.path.getmtime(f'{RA}/build/{g}.npz') for g in('enzo','enzo2')): d=np.load(f); E['onda']=(w,d['m'],d['s'])
    else: m,s=marcas(w); np.savez(f,m=m,s=s); E['onda']=(w,m,s)
    prepara(E); return E
def marcas(w): # donde empieza cada latido; en los sonidos sordos y los silencios, una marca cada 4 ms
    p=parselmouth.Sound(w,SR); pp=call([p,p.to_pitch_ac(time_step=.005,pitch_floor=60,pitch_ceiling=350,voicing_threshold=.4,octave_jump_cost=.6)],'To PointProcess (cc)'); g=np.array([call(pp,'Get time from index',i+1) for i in range(call(pp,'Get number of points'))])*SR; M=[];V=[];c=0.
    for q in np.append(g,len(w)):
        if q-c>.018*SR: e=np.arange(c+176,q-88,176.); M+=list(e); V+=[0]*len(e)
        if q<len(w): M.append(q); V.append(1)
        c=q
    return np.array(M),np.array(V)
def prepara(E): # lo que hace falta para elegir rapido: bordes, indice por sonido, voz rota, temblor del tono
    q=lambda t:E['L'][int(np.clip(round(t/H),0,len(E['L'])-1))]; E['B']=[(q(a),q(b)) for _,a,b,*_ in E['P']]; E['por']={}; E['roto']=[]; SO=set('aeioulmnrbdg')
    for k,p in enumerate(E['P']):
        E['por'].setdefault(p[0],[]).append(k); f=E['f0'][int(p[1]/H)+1:max(int(p[2]/H),int(p[1]/H)+2)]; so=f[f>0]
        E['roto'].append(0. if p[0] not in SO else (0 if p[0] in 'bdgr' else 3.*max(0,.8-(f>0).mean()))+(3. if len(so) and so.min()<82 else 0)+(10.*max(0,np.abs(np.diff(so)).max()/np.median(so)-.12) if len(so)>2 else 0))
    fe=E['f0']; t=np.arange(len(fe)); l=12*np.log2(np.interp(t,t[fe>0],fe[fe>0])); E['mic']=(l-gs(l,8))*(gs((fe>0).astype(float),2)>.95); E['tono']=gs(l,2); le=nivel(E['L']); E['N']=normal(E['L'],le>np.percentile(le,95)-32); E['med']=medias(E)
def normal(L,habla): # envolvente sin el color de cada persona: cada banda, centrada y con la misma dinamica
    Z=aplana(L); a=Z[habla]; Z=(Z-a.mean(0))/(a.std(0)+3); return gs(Z[:,6:118],2,axis=1)[:,::4]
def recorta(M,x): # los sonidos del borde de cada frase acaban donde acaba la voz, no donde dice el alineador
    l=nivel(M['L']); P=[list(p) for p in M['P']]
    for a,b in frases(M):
        i0,i1=int(a/H),int(b/H)+1; m=np.percentile(l[i0:i1],92); k=np.where(gs(l,1)[max(0,i0-6):i1+8]>m-30)[0]+max(0,i0-6); na,nb=k[0]*H,k[-1]*H+.006
        for p in P:
            if abs(p[1]-a)<1e-6: p[1]=min(max(na,a-.03),p[2]-.03)
            if abs(p[2]-b)<1e-6: p[2]=max(min(nb,b+.04),p[1]+.03)
    return {**M,'P':[tuple(p) for p in P]}
def elige(M,E,wj,ncand=40,wd=.5,we=.10): # el camino de sonidos de Enzo que mejor encaja, con premio a los que ya iban seguidos en su grabacion
    mM,mE=medias(M),E['med']; P=M['P']; C_=[];c_=[]
    for j,(p,a,b,pr,nx,tn) in enumerate(P):
        s=tray(M,j,9)[0]-mM[p]; s=s-s.mean(); r=[]
        for k in E['por'].get(p,[]):
            q=E['P'][k]; c=sum(0 if u==v else .5 if CL[u]==CL[v] else 1.2 if '#' not in(u,v) else 2 for u,v in((pr,q[3]),(nx,q[4])))+.8*(tn!=q[5])+wd*abs(np.log2((q[2]-q[1])/(.75*(b-a))))+E['roto'][k]; r.append((c,k))
        r=sorted(r)[:ncand]; o=[]
        for c,k in r: e=tray(E,k,9)[0]-mE[p]; e=e-e.mean(); o.append(c+we*np.sqrt(((e-s)[:,12:100]**2).mean()))
        C_.append([k for _,k in r]); c_.append(np.array(o))
    D=[c_[0]]; R=[]
    for j in range(1,len(P)):
        junto=P[j][1]-P[j-1][2]<.06; J=np.zeros((len(C_[j-1]),len(C_[j])))
        if junto:
            for u,k in enumerate(C_[j-1]):
                for v,l in enumerate(C_[j]): J[u,v]=0 if l==k+1 else .5+np.sqrt(((E['B'][k][1]-E['B'][l][0])[8:110]**2).mean())/6
        t=D[-1][:,None]+wj*J; R.append(t.argmin(0)); D.append(t.min(0)+c_[j])
    i=int(D[-1].argmin()); s=[i]
    for r in R[::-1]: i=int(r[i]); s.append(i)
    return [C_[j][i] for j,i in enumerate(s[::-1])]
def cadena(E,sel,P,j0,j1): # fotogramas de Enzo, seguidos y a su tiempo, de los sonidos j0..j1; r: a que sonido pertenece cada uno
    I=[];R=[]
    for j in range(j0,j1):
        a,b=E['P'][sel[j]][1:3]; k=np.arange(int(round(a/H)),max(int(round(a/H))+3,int(round(b/H)))); I+=list(k); R+=list(j+(np.arange(len(k))+.5)/len(k))
    return np.array(I),np.array(R)
def dtw(C,lin,ancho): # camino monotono: a cada fotograma nuestro (fila), uno de Enzo (columna)
    n,m=C.shape; D=np.full((n,m),1e9); B=np.zeros((n,m),np.int8); pas=(0,1,2,3); pen=(.55,0,.12,.45)
    for i in range(n):
        lo,hi=max(0,int(lin[i]-ancho)),min(m,int(lin[i]+ancho)+1)
        if i==0: D[0,lo:min(hi,3)]=C[0,lo:min(hi,3)]; continue
        c=np.array([np.concatenate([np.full(s,1e9),D[i-1,:m-s]])+pen[k] for k,s in enumerate(pas)])[:,lo:hi]; k=c.argmin(0); D[i,lo:hi]=c[k,np.arange(hi-lo)]+C[i,lo:hi]; B[i,lo:hi]=k
    j=m-1-int(np.argmin(D[n-1,m-1:max(m-5,0):-1])); o=[j]
    for i in range(n-1,0,-1): j-=pas[B[i,j]]; o.append(max(j,0))
    return np.array(o[::-1])
def alinea(M,E,sel): # para cada fotograma nuestro: que fotograma (con decimales) de Enzo le toca
    l=nivel(M['L']); le=nivel(E['L']); hm=l>np.percentile(l,95)-32
    N=normal(M['L'],hm); P=M['P']; n=len(l); z=np.full(n,np.nan); G=[]; j=0
    while j<len(P):
        k=j+1
        while k<len(P) and P[k][1]-P[k-1][2]<.06: k+=1
        a,b=P[j][1],P[k-1][2]; i=np.arange(int(a/H),min(n,int(np.ceil(b/H)))); I,R=cadena(E,sel,P,j,k); t=i*H; xs=[P[q][1] for q in range(j,k)]+[b]; r=np.interp(t,xs,np.arange(j,k+1)); lin=np.interp(r,R,np.arange(len(I)))
        q=lambda v:np.clip(v,-34,0)/9; lu=q(l[i]-np.percentile(l[i],92))[:,None]; lv=q(le[I]-np.percentile(le[I],92))[None]; vu=(M['f0'][i]>0).astype(float)[:,None]; ve=(E['f0'][I]>0).astype(float)[None]
        C=np.sqrt(((N[i][:,None]-E['N'][I][None])**2).mean(2))+.55*np.abs(lu-lv)+.5*np.abs(vu-ve); w=dtw(C,lin,14); G.append((i,I,w)); s=gs(w.astype(float),1.2); z[i]=I[np.clip(np.round(s).astype(int),0,len(I)-1)]; j=k
    return z,G
def late(E,G,z,v,u,Lr,fr,n): # cada latido de la voz nueva es un latido de verdad de Enzo, puesto a la distancia que pide el tono y con el volumen que toca
    w,m,s=E['onda']; mi_=np.round(m).astype(int); N=int(len(u)*H*SR); o=np.zeros(N+6000); q=np.zeros(N+6000); no=np.arange(len(u))
    def sitio(t): # fotograma de Enzo que suena en la muestra t (None: silencio)
        a=np.interp(t/SR/H,no,u); i=int(a)
        if i>=n-1 or not v[i]: return None
        return z[i]+(a-i)*(z[i+1]-z[i]) if v[i+1] and 0<=z[i+1]-z[i]<5 else z[i]+(a-i)
    pe=np.diff(m,append=m[-1]+400).astype(float); sm=np.array([np.median(pe[max(0,k-4):k+5]) for k in range(len(pe))]); jit=np.where((s==1)&(np.roll(s,-1)==1),np.clip(pe/sm,.95,1.05),1.)
    T=0.; pr=None;
    while T<N-600:
        e=sitio(T)
        if e is None: T+=176; continue
        c=e*H*SR; k=int(np.clip(np.searchsorted(m,c),1,len(m)-2)); k=k if m[k]-c<c-m[k-1] else k-1; so=s[k]
        if so: # de los latidos vecinos, el que mejor sigue al anterior: si se alternan dos distintos, la voz se rompe y suena una octava abajo
            ca=[q for q in range(max(1,k-2),min(len(m)-2,k+3)) if s[q] and abs(m[q]-c)<SR*.014]; 
            if pr is not None and len(ca)>1:
                X=np.array([w[mi_[q]-150:mi_[q]+190] for q in ca]); X=X/(np.linalg.norm(X,axis=1)[:,None]+1e-9); k=ca[int(np.argmax(X@pr-np.abs(m[np.array(ca)]-c)/SR*1000/8))]
            pr=w[mi_[k]-150:mi_[k]+190]; pr=pr/(np.linalg.norm(pr)+1e-9)
        else: pr=None
        P=SR/np.interp(T/SR/H,no,fr)
        if so:
            L,R=m[k]-m[k-1],m[k+1]-m[k]; L=min(L,800) if s[k-1] else min(L,P); R=min(R,800) if s[k+1] else min(R,P); c0=int(round(m[k]))
        else: L=R=176.; c0=int(round(c))
        L,R=max(40,int(L)),max(40,int(R)); a,b=max(0,c0-L),min(len(w),c0+R); y=np.arange(a-c0,b-c0); h=np.where(y<0,.5+.5*np.cos(np.pi*y/L),.5+.5*np.cos(np.pi*y/R)); i=int(round(T))+a-c0
        if i>=0: j=i+b-a; o[i:j]+=w[a:b]*h; q[i:j]+=h*(1-so)
        T+=P*jit[k] if so else 176.
    o=(o/np.maximum(q,1))[:N]; zz=np.array([(lambda e:np.nan if e is None else e)(sitio(i*H*SR)) for i in no]); ok=~np.isnan(zz); K=np.clip(np.where(ok,zz,0).astype(int),0,len(E['L'])-1); D_=np.where(ok[:,None],Lr-E['L'][K],0); base=np.median(D_[ok].mean(1)); D_=np.where(ok[:,None],np.clip(D_,base-24,base+16),0); D_=gs(D_,1.,axis=0); return filtra(o,D_)
def frena(f1,v,mx): # el tono no puede correr mas que el de Enzo: mx semitonos por fotograma, dentro de cada tramo sonoro
    l=12*np.log2(np.maximum(f1,1)); e=np.flatnonzero(np.diff(np.concatenate([[0],v.astype(int),[0]])))
    for a,b in e.reshape(-1,2):
        k=l[a:b].copy(); A_=k.copy(); B_=k.copy()
        for i in range(1,b-a): A_[i]=A_[i-1]+np.clip(k[i]-A_[i-1],-mx,mx)
        for i in range(b-a-2,-1,-1): B_[i]=B_[i+1]+np.clip(k[i]-B_[i+1],-mx,mx)
        l[a:b]=(A_+B_)/2
    return 2**(l/12)
def copia_tono(f1,M,E,sel,zi,q): # donde coinciden varias silabas seguidas con algo que Enzo ya dijo, se toma tambien parte de su entonacion
    li=E['tono']; l=12*np.log2(f1); P=M['P']; w=np.zeros(len(l)); D=np.zeros(len(l)); a=0
    for j in range(1,len(sel)+1):
        if j==len(sel) or sel[j]!=sel[j-1]+1 or P[j][1]-P[j-1][2]>.06:
            if j-a>=6:
                i=np.arange(int(P[a][1]/H),min(len(l),int(P[j-1][2]/H))); d=gs(li[zi[i]],2)-l[i]; D[i]=d-.6*(d.mean() if a>3 else 0); w[i]=q
            a=j
    return 2**((l+D*gs(w,4))/12)
def convierte(x,M,E,corr=None,cuanto=.93,med=124,k=3.6,niv=.8,cons=1.5,ritmo=.6,junta=1.5,copia=.7,freno=.3,mic=.6): # devuelve la onda y una funcion que lleva los segundos de la grabacion a los de la voz nueva
    P=M['P']; sel=elige(M,E,junta); z,G=alinea(M,E,sel); n=len(z); v=~np.isnan(z); zi=np.where(v,z,0).astype(int); mM,mE=medias(M),E['med']; ref=np.mean([mM[q][20:90].mean() for q in VOC if q in mM])-np.mean([mE[q][20:90].mean() for q in VOC])
    T=np.where(v[:,None],E['L'][zi]+ref,M['L']); TA=np.where(v[:,None],E['A'][zi],M['A']); mi=np.where(v,E['mic'][zi],0)
    for i,I,w in G: # en las uniones entre trozos de sitios distintos se funden 20 ms; dentro, casi nada
        sal=np.where(np.abs(np.diff(I[w]))>4)[0]; T[i]=gs(T[i],.6,axis=0); TA[i]=gs(TA[i],.8,axis=0); g=np.zeros(len(i)); g[sal]=1; g[np.minimum(sal+1,len(i)-1)]=1; g=np.clip(gs(g,2.)*4,0,1)[:,None]; T[i]=T[i]*(1-g)+gs(T[i],3.,axis=0)*g; TA[i]=TA[i]*(1-g)+gs(TA[i],3.,axis=0)*g
    so=np.zeros(n)
    for q,a,b,*_ in P:
        if q in('p','t','k','s','z','f','ch','b','d','g','j'): so[int((a+.004)/H):int((b-.002)/H)+1]=1. if q in 'ptkszfch' else .5
    s=np.where(v,np.clip(gs(nivel(T)-nivel(M['L']),1.)*niv,-14,14),0)+cons*gs(so,1.2); D=(aplana(T)-aplana(M['L']))*cuanto; ent=gs(v.astype(float),1.)[:,None]; so_=(M['f0']>0).astype(float); vz=np.clip((gs(so_,1.)-.5)*4+.5,0,1); vv=uniform_filter1d(so_,3)>.3
    f1,_=melodia(M,med,k); f1=copia_tono(frena(f1,gs(so_,1)>.2,freno),M,E,sel,zi,copia)*2**(mic*mi/12)
    if corr is not None: D=D+vz[:,None]*corr[0]+(1-vz)[:,None]*corr[1]
    L=M['L']+(D+s[:,None])*ent-np.minimum(20,4*distance_transform_edt(~v))[:,None]; A=M['A']*(1-cuanto)+TA*cuanto # fuera de las frases, silencio de verdad
    r=np.ones(n)
    for i,I,w in G: gl=len(I)/len(i); r[i]=(np.clip(np.gradient(gs(w.astype(float),4))/gl,.5,1.9)*gl)**ritmo
    m=np.concatenate([[0],np.cumsum(gs(r,2.))[:-1]]); u=np.interp(np.arange(int(m[-1])+1),m,np.arange(n)); i=np.clip(u.astype(int),0,n-2); w=(u-i)[:,None]; it=lambda Z:Z[i]*(1-w)+Z[i+1]*w; Lr,Ar=it(L),it(A); fr=np.interp(u,np.arange(n),f1); vr=np.interp(u,np.arange(n),vv.astype(float))>.5; N=int(len(Lr)*H*SR); al=lambda y:np.pad(y,(0,max(0,N-len(y))))[:N]
    Lb=np.array([np.interp(fbin,FM,l) for l in Lr]); Ab=np.clip(np.array([np.interp(fbin,FM,a) for a in Ar]),-60,0); Ab[~vr]=0; yw=al(pw.synthesize(np.where(vr,fr,0.),np.ascontiguousarray(10**(Lb/10)),np.ascontiguousarray(10**(Ab/20)),SR,5.)); y=al(late(E,G,z,v,u,Lr,fr,n))
    q=parselmouth.Sound(y,SR).to_pitch_ac(time_step=.005,pitch_floor=50,pitch_ceiling=450,voicing_threshold=.3,octave_jump_cost=.2); fm=np.interp(np.arange(len(u))*H,q.xs(),q.selected_array['frequency']); lv=gs(nivel(Lr),1) # instantes en que la voz se rompe (sale otro tono): ahi, la de WORLD
    mal=vr&(lv>np.percentile(lv,95)-26)&(E['f0'][zi[np.clip(np.round(u).astype(int),0,n-1)]]>0)&((fm<fr*2**(-3.5/12))|(fm>fr*2**(3.5/12)))&(gs(vr.astype(float),2)>.9); mal=np.clip(gs((uniform_filter1d(mal.astype(float),9)>.3).astype(float),2.)*1.5,0,1); e=lambda q:np.sqrt(gs(q*q,SR*.02))+1e-6; w=np.interp(np.arange(N),np.arange(len(u))*H*SR,mal); y=y*(1-w)+yw*np.clip(e(y)/e(yw),.1,10)*w
    return y/np.abs(y).max()*.9,lambda t:float(np.interp(t/H,np.arange(n),m))*H
W2=np.hanning(2048); FR=np.fft.rfftfreq(2048,1/SR); C60=700*(10**(np.linspace(mel(120),mel(14000),60)/2595)-1); BD=[(FR>=C60[max(0,i-1)])&(FR<=C60[min(59,i+1)]) for i in range(60)]
def retrato(p): # espectro medio de lo sonoro y de lo sordo en una voz ya hecha
    x,_=sf.read(p); x=(x if x.ndim==1 else x.mean(1))[:75*SR]; P=parselmouth.Sound(x,SR).to_pitch_ac(time_step=.01,pitch_floor=90,pitch_ceiling=600,voicing_threshold=.5,octave_jump_cost=.6); I=np.arange(0,len(x)-2048,441); X=np.array([np.abs(np.fft.rfft(x[i:i+2048]*W2))**2 for i in I]); e=X.sum(1)+1e-12; v=np.interp((I+1024)/SR,P.xs(),P.selected_array['frequency']>0)>.9
    B=np.array([10*np.log10(X[:,b].mean(1)+1e-12) for b in BD]).T; a=e>np.percentile(e,99)*1e-4; s=B[v&a]; return (s-s[:,5:35].mean(1)[:,None]).mean(0),(B[(~v)&a]-10*np.log10(np.mean(10**(s[:,5:35]/10)))).mean(0)
if __name__=='__main__':
    ep=sys.argv[1]
    for a,b in(('voz_original.wav','voz_mia.wav'),('voz_fonemas.json','voz_mia_fonemas.json')):
        if not os.path.exists(f'{ep}/{b}'): shutil.copy(f'{ep}/{a}',f'{ep}/{b}')
    x,sr=sf.read(ep+'/voz_mia.wav'); assert sr==SR; x=x if x.ndim==1 else x.mean(1); M=carga(ep+'/voz_mia.wav',ep+'/voz_mia_fonemas.json',110,520); M=recorta(limpia_tono(M,x),x); E=enzo(); T=[retrato(f'{RA}/{e}/voz.wav') for e in('ep04_desaparecidos','ep02_ojeras')]; corr=None
    for vuelta in range(3):
        y,j=convierte(x,M,E,corr,**AJUSTE); W=json.load(open(ep+'/voz_mia_fonemas.json')); k=0
        for w in W:
            for f in w['f']: f[1],f[2]=j(M['P'][k][1]),j(M['P'][k][2]); k+=1
            w['a'],w['b']=w['f'][0][1],w['f'][-1][2]
        sf.write(ep+'/voz_original.wav',y,SR,subtype='PCM_16'); json.dump(W,open(ep+'/voz_fonemas.json','w'),ensure_ascii=False); subprocess.run([sys.executable,RA+'/scripts/interpreta.py',ep],check=True)
        r=retrato(ep+'/voz.wav'); d=[(T[0][q]+T[1][q])/2-r[q] for q in(0,1)]; print(f'vuelta {vuelta+1}: distancia a Tuga, vocales {np.abs(d[0]).mean():.1f} dB, consonantes {np.abs(d[1]).mean():.1f} dB',flush=True)
        c=[.8*np.interp(FM*1.30,C60,gs(np.clip(d[0],-7,7),1.2)),.8*np.clip(np.interp(FM*1.30,C60,gs(np.clip(d[1],-7,7),1.2)),-5,5)]; corr=c if corr is None else [corr[q]+.7*c[q] for q in(0,1)]
