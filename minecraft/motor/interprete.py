"""Interpreta una narracion: coge la voz grabada por grupos de respiracion y la vuelve a decir con la intencion que pide direccion.py.
Lo que no se cambia pasa intacto (las consonantes y los finales roncos son copia exacta); solo se tocan las vocales."""
import re,json,numpy as np,voz as Z,voz_natural as N; from scipy.signal import fftconvolve,butter,sosfiltfilt
SORDAS={'p','t','k','ch','s','z','f','j','x'}; VOC='aeiou'; db=Z.db
def lee_marcas(t): # '^!pueblo~,' -> ('pueblo,', {sube,baja,fuerte,quita,larga})
    a,w=re.match(r'^([\^_!\-]*)(.*)$',t).groups(); return w.replace('~',''),dict(sube=a.count('^'),baja=a.count('_'),fuerte=a.count('!'),quita=a.count('-'),larga=w.count('~'))
def rampa(t,a,b,q): return np.clip((t-a)/q+1,0,1)*np.clip((b-t)/q+1,0,1) # 1 entre a y b, con orillas de q segundos
def loma(t,a,b,q0,q1): r=np.clip(np.minimum((t-(a-q0))/(q0+(b-a)*.45),((b+q1)-t)/(q1+(b-a)*.45)),0,1); return .5-.5*np.cos(np.pi*r)
# --- esfuerzo de la voz: hablar flojito o a gritos no es solo volumen, cambia el color ---
Fq=[0,120,250,500,900,1500,2500,4000,5500,8000,12000,22050]; MAS=[-3,-2.5,-1.5,0,1.2,3.8,4.6,4.2,3.4,2.6,2,2]; MENOS=[1.5,1.5,1.2,0,-1.2,-3.6,-5,-5,-4,-3,-3,-3]
def _stft(x,n,h): w=np.sqrt(np.hanning(n+1)[:-1]); p=np.pad(x,(n,n+h)); k=(len(p)-n)//h+1; i=np.arange(n)[None]+h*np.arange(k)[:,None]; return np.fft.rfft(p[i]*w),w,len(p)
def _une(X,w,L,n,h,largo):
    z=np.fft.irfft(X,n)*w; o=np.zeros(L); s=np.zeros(L); w2=w*w
    for k in range(len(z)): o[k*h:k*h+n]+=z[k]; s[k*h:k*h+n]+=w2
    return (o/np.maximum(s,1e-6))[n:n+largo]
def esfuerzo(x,sr,E,soplo,rng): # E y soplo: una curva por muestra (E de -1 a 1, soplo de 0 a 1)
    n,h=1024,256; X,w,L=_stft(x,n,h); f=np.fft.rfftfreq(n,1/sr); t=np.clip(np.arange(len(X))*h-n+n//2,0,len(x)-1); e=E[t][:,None]; G=np.where(e>0,e*np.interp(f,Fq,MAS),-e*np.interp(f,Fq,MENOS)); y=_une(X*db(G),w,L,n,h,len(x))
    if soplo.max()>.01: # aire: el mismo color de la voz, pero con ruido en vez de cuerdas vocales (ventana corta: sigue el latido de la voz)
        hi=sosfiltfilt(butter(2,1700,'hp',fs=sr,output='sos'),y); n2,h2=256,64; X,w,L=_stft(hi,n2,h2); R=_une(np.abs(X)*np.exp(2j*np.pi*rng.random(X.shape)),w,L,n2,h2,len(x)); R=sosfiltfilt(butter(2,1700,'hp',fs=sr,output='sos'),R); y=y-hi*soplo*.45+R*soplo*1.05
    return y
def contraste(z,sr,c): # agranda la diferencia entre silabas fuertes y flojas (al reves que un compresor)
    e=20*np.log10(np.sqrt(Z.suave(z**2,sr,.09))+1e-6); r=np.percentile(e[e>e.max()-25],72); return z*db(Z.suave(np.clip((e-r)*c,-3.5,2.5)+10,sr,.05)-10)
def cueva(sr,rt=1.15,semilla=5): # eco de cueva: unas paredes cercanas y una cola larga y oscura
    r=np.random.default_rng(semilla); n=int(rt*1.3*sr); t=np.arange(n)/sr; c=r.standard_normal(n)*10**(-3*t/rt)*np.clip(t/.03,0,1); c=sosfiltfilt(butter(2,[260,3600],'bp',fs=sr,output='sos'),c); c/=np.sqrt((c**2).sum())
    for d,g in((.021,.5),(.034,.42),(.052,.36),(.079,.28),(.113,.2)): c[int(d*sr)]+=g*.55
    return c/np.sqrt((c**2).sum())
def sala(sr,rt=.16,semilla=9): # la habitacion donde se graba: casi no se nota, pero sin ella la voz suena a maquina
    r=np.random.default_rng(semilla); n=int(rt*1.2*sr); t=np.arange(n)/sr; c=r.standard_normal(n)*10**(-3*t/rt)*np.clip(t/.004,0,1); c=sosfiltfilt(butter(2,[220,6500],'bp',fs=sr,output='sos'),c); c/=np.sqrt((c**2).sum())
    for d,g in((.0031,.55),(.0052,-.45),(.0083,.4),(.0117,-.3),(.0171,.25)): c[int(d*sr)]+=g
    return c/np.sqrt((c**2).sum())
def graba(x,sr,W,A,B,D,V,GE,rng): # W: palabras del grupo con sus fonemas y marcas; [A,B] trozo de la grabacion; D: direccion; V: voz del personaje
    fo=V['cinta']*(1+D.get('cuerpo',0)); y=Z.cinta(x[int(A*sr):int(B*sr)],fo); d=len(y)/sr; T=N.marcas(y,sr,fmin=max(60,78*fo),fmax=330*fo/1.12); T=N.afina(y,sr,T) if GE.get('afina') else T; g=np.arange(0,d+.001,.001); t0=lambda u:(u-A)/fo
    son=np.zeros(len(g),bool)
    for m in T: son[int(m[0]*1000)+3:max(int(m[0]*1000)+3,int(m[-1]*1000)-2)]=True
    # ritmo
    s=np.ones(len(g)); v0,v1=D['v'] if isinstance(D['v'],tuple) else (D['v'],)*2; w0,w1=W[0]['a'],W[-1]['b']; uv=max([q for q,f in enumerate(W[-1]['f']) if f[0] in VOC] or [0])
    for w in W:
        M=w['m']; marca=M['fuerte'] or M['sube'] or M['baja'] or M['larga']
        for q,(n,a,b) in enumerate(w['f']):
            v=v0+(v1-v0)*min(1,max(0,((a+b)/2-w0)/max(.1,w1-w0))); v=v if marca else v*GE.get('prisa',1); r=1/v if n in VOC else v**-.55
            if w['m']['larga'] and n in VOC: r*=(1+.42*w['m']['larga']) if q==w['t'] else (1.16 if q>(w['t'] or 0) else 1.04)
            if marca and q==w['t']: r=max(r,min(GE.get('estira',2.8),(.08+.045*M['larga']+.03*max(0,M['fuerte']-1))*v**-.4/(b-a))) # la silaba fuerte de una palabra marcada dura lo que tiene que durar, por deprisa que la dijera
            if w['m']['quita']: r*=.9
            if D.get('suelta') and w is W[-1] and q==uv and n in VOC: r*=max(1.45,min(2.2,.125/max(.03,b-a)))
            if n in SORDAS: r=1/fo
            s[(g>=t0(a))&(g<t0(b))]=r*fo
    s=np.convolve(np.pad(s,6,'edge'),np.hanning(15)[1:-1]/np.hanning(15).sum(),'valid')[:len(g)]; s[~son]=1. # sin cuerdas vocales: copia exacta
    if 'dura' in D: a,b=t0(W[0]['a']),t0(W[-1]['b']); k=son&(g>=a)&(g<b)&(s>1); s[k]=1+(s[k]-1)*max(0,(D['dura']-(b-a))/max(1e-6,((s[k]-1)*.001).sum())) # duracion exacta (silabas cantadas)
    G=np.concatenate([[0],np.cumsum(s[:-1]*.001)])
    # melodia
    F=np.concatenate([1/np.diff(m) for m in T]) if T else np.array([150.]); Ft=np.concatenate([(m[1:]+m[:-1])/2 for m in T]) if T else np.array([0.]); c=12*np.log2(np.interp(g,Ft,np.convolve(np.pad(F,2,'edge'),np.ones(5)/5,'valid'))/(GE['base']*fo)); c0=np.median(c[son]) if son.any() else 0
    e=c-c0; nue=V['tono']+D['t']+c0+np.where(e>0,e*D['m'],e*(1+(D['m']-1)*.35)); E=np.full(len(g),float(D['e'])); vol=np.zeros(len(g))
    for w in W:
        M=w['m']; a,b=t0(w['a']),t0(w['b']); p,q=(t0(w['f'][w['t']][1]),t0(w['f'][w['t']][2])) if w['t'] is not None else (a,b)
        if M['sube']: nue+=2.1*M['sube']*loma(g,p,q,.09,.11)
        if M['baja']: nue-=1.7*M['baja']*loma(g,a,b,.05,.1)
        if M['fuerte']: r=rampa(g,p-.03,q+.03,.06)*.6+rampa(g,a,b,.05)*.4; vol+=(.6+1.6*M['fuerte'])*r; E+=.32*M['fuerte']*r
        if M['quita']: vol-=1.8*M['quita']*rampa(g,a,b,.04)
    # una vocal alargada con el tono quieto suena a robot: se le da el gesto que haria una persona (sube y cae, o se va cayendo), mas cuanto mas larga y menos si ya se movia sola
    for w in W:
        if w['t'] is None or 'nota' in D: continue
        M=w['m']; p,q=t0(w['f'][w['t']][1]),t0(w['f'][w['t']][2]); i=son&(g>=p)&(g<=q)
        if i.sum()<12: continue
        p,q=g[i][0],g[i][-1] # solo la parte que suena
        am=GE.get('gesto',1.)*(1+.35*max(0,M['fuerte']-1))*np.clip((s[i].sum()*.001-.085)/.075,0,1.4)*np.clip(1.25-np.ptp(np.percentile(e[i],[5,95]))*D['m']/4,.2,1)
        X_,Y_=([0,.45,1],[-2.0,-.4,1.1]) if '?' in w['w'] else ([0,.12,.42,.72,1],[-1.7,-.7,1.2,.1,-2.2]) if M['sube'] or M['fuerte'] and not M['baja'] else ([0,.2,.6,1],[1.0,.9,-.4,-2.1]) if M['baja'] else ([0,.3,.7,1],[-.6,.6,.1,-1.1])
        nue+=am*np.interp((g-p)/(q-p),[-.05/(q-p),*X_,1+.07/(q-p)],[0,*Y_,0])
    dr=np.random.default_rng(len(g)); nue+=GE.get('deriva',.16)*sum(np.sin(2*np.pi*(f_*G+dr.random())) for f_ in(1.9,3.3,5.2)) # la voz nunca esta quieta del todo
    if 'crece' in D: u=g/d; a,b,p,q=D['crece']; vol+=a+(b-a)*u; nue+=p+(q-p)*u; E+=(a+(b-a)*u)*.12
    te=12*np.log2(V['techo']/GE['base']); nue=np.where(nue>te,te+(nue-te)*.4,nue); k=2**((nue-c)/12)/fo # Hz de salida / Hz de la cinta
    fija=None
    if 'nota' in D: # cantado: nota con llegada desde abajo y vibrato al final
        u=lambda z:np.interp(z,g,G); a,b=G[son.argmax()],G[len(son)-1-son[::-1].argmax()]; H=440*2**((D['nota']-69)/12)
        def fija(z): z=u(z); r=(z-a)/max(.1,b-a); return H*2**((-1.7*np.clip(1-(z-a)/.13,0,1)**2+.28*np.sin(2*np.pi*4.9*(z-a))*np.clip(r*1.8-.5,0,1))/12)
    z,_=N.cambia(y,sr,(g,G),lambda u:np.interp(u,g,k),T,corte=6000 if 'nota' in D else GE.get('corte',4000),semilla=int(rng.integers(1e6)),fija=fija,vivo=GE.get('vivo',1.)); n=len(z); tz=np.interp(np.arange(n)/sr,G,g); cu=lambda q:np.interp(tz,g,Z.suave(q-q.min(),1000,.03)+q.min())
    z=contraste(z,sr,D['c'])*db(cu(vol)); sp=np.full(n,float(D['s']))
    if D.get('suelta'): # la grabacion seguia sin pausa: la ultima vocal se apaga poco a poco, como al callarse de verdad
        a,b=(np.interp(t0(q),g,G) for q in(W[-1]['f'][uv][1],W[-1]['b'])); u=np.clip((np.arange(n)/sr-(a+.3*(b-a)))/(.7*(b-a)),0,1); z=z*db(-30*u**1.6); sp=np.maximum(sp,.7*u)
    z=esfuerzo(z,sr,np.clip(cu(E),-1,1.15),sp,rng)
    return z,(lambda u:float(np.interp(t0(u),g,G))),dict(tono=GE['base']*2**(np.median(nue[son])/12) if son.any() else 0,agudo=GE['base']*2**(np.percentile(nue[son],98)/12) if son.any() else 0)
