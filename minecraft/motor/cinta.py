"""La voz como una cinta de casete: para actuar se acelera, se frena o se sube de volumen la grabacion entera, sin fabricar ni un sonido.
Es lo que hacen las voces de las referencias (tono y garganta suben a la vez). Retocar silaba a silaba dejaba la voz demasiado quieta y sonaba a robot (ver GUIA.md)."""
import re,subprocess,tempfile,numpy as np,parselmouth,soundfile as sf,voz as Z; from pedalboard import time_stretch; from scipy.signal import resample_poly,fftconvolve,butter,sosfiltfilt; from scipy.ndimage import map_coordinates
db=Z.db; VOC='aeiou'; OS=4
def lee_marcas(t): # '^!pueblo,' -> ('pueblo,', {sube,baja,fuerte})
    a,w=re.match(r'^([\^_!]*)(.*)$',t).groups(); return w,dict(sube=a.count('^'),baja=a.count('_'),fuerte=a.count('!'))
def suelo(c,k,r,w=.9): # cuantos semitonos hay que subir el contorno c para que por debajo de k solo baje una parte r de lo que bajaria (codo suave)
    d=(c-k)/w; return (k+r*(c-k)+(1-r)*w*np.logaddexp(0,d))-c
def garganta(y,sr,k): # baja la garganta k(muestra) semitonos (la sube, si es negativo) sin tocar el tono: solo es un filtro que se mueve despacio (donde k es 0, no cambia nada)
    n=1024; h=128; w=np.hanning(n+1)[:-1]; N=len(y); p=np.pad(y,(n,n)); o=np.zeros(len(p)); q=np.zeros(len(p)); f=np.arange(n//2+1)*sr/n; li=np.zeros(n); m=int(.0027*sr); li[0]=1; li[1:m]=2*np.cos(np.linspace(0,np.pi/2,m-1))**.5
    for i in range(0,len(p)-n,h):
        X=np.fft.rfft(p[i:i+n]*w); s=k[min(N-1,max(0,i-n//2))]
        if abs(s)>.05:
            c=np.fft.irfft(np.log(np.abs(X)+1e-6)); E=np.fft.rfft(c*li,n).real; X=X*np.exp(np.clip(np.interp(f*2**(s/12),f,E)-E,-2.3,1.6))
        o[i:i+n]+=np.fft.irfft(X)*w; q[i:i+n]+=w*w
    return (o/np.maximum(q,1e-6))[n:n+N]
def loma(t,a,b,q0,q1): r=np.clip(np.minimum((t-(a-q0))/(q0+(b-a)*.45),((b+q1)-t)/(q1+(b-a)*.45)),0,1); return .5-.5*np.cos(np.pi*r)
def rampa(t,a,b,q): return np.clip((t-a)/q+1,0,1)*np.clip((b-t)/q+1,0,1)
def melodia(x,sr,colas=False,k_=1.): # k_: cuanto mas aguda es la voz de la grabacion que los 130 Hz de Enzo (una voz de mujer o de nino, 1.7), para no cortarle los agudos
    # # tono de la grabacion cada 5 ms, en semitonos sobre 130 Hz, sin huecos (los sonidos sordos se rellenan) y suavizado
    p=parselmouth.Sound(x.astype(float),sr).to_pitch_ac(time_step=.005,pitch_floor=70*k_,pitch_ceiling=330*k_,silence_threshold=.05,voicing_threshold=.55,octave_cost=.02,octave_jump_cost=.6,voiced_unvoiced_cost=.2); q=p.selected_array['frequency'].copy(); t=p.xs()
    if colas: # los finales de frase, flojos y roncos, ese medidor los da por sordos: se rellenan con otro mas sensible, solo con trozos de mas de 20 ms que esten en el tono de Enzo
        p=parselmouth.Sound(x.astype(float),sr).to_pitch_ac(time_step=.005,pitch_floor=42*k_,pitch_ceiling=330*k_,silence_threshold=.03,voicing_threshold=.35,octave_cost=.012,octave_jump_cost=.5); u=p.selected_array['frequency']; u=np.where((u>0)&(u<64*k_),u*2,u); w=np.where(q>0,0,u[np.clip(np.round(np.interp(t,p.xs(),np.arange(len(u)))).astype(int),0,len(u)-1)]); k=0 # por debajo de 64 Hz es la mitad del tono de verdad
        while k<len(w):
            j=k+1
            while w[k] and j<len(w) and w[j] and abs(12*np.log2(w[j]/w[j-1]))<2.5: j+=1
            if w[k] and j-k>=5 and 74*k_<np.median(w[k:j])<225*k_: q[k:j]=w[k:j]
            k=j
    i=q>0; c=np.interp(t,t[i],12*np.log2(q[i]/130)); h=np.hanning(17); return t,np.convolve(np.pad(c,8,'edge'),h/h.sum(),'valid'),i
def estira(y,sr,st,mapa=False): # alarga sin cambiar el tono (Rubber Band R3). st: un numero, o una curva por muestra. Devuelve tambien donde ha quedado cada muestra (en muestras). mapa: curva exacta y mas limpia, con el programa rubberband
    if np.ndim(st)==0:
        z=y if abs(st-1)<.005 else time_stretch(y.astype(np.float32)[None],sr,stretch_factor=1/st,high_quality=True,preserve_formants=False)[0].astype(float); return z,np.arange(len(y))*float(st)
    mp=np.concatenate([[0],np.cumsum(st[:-1])])
    if not mapa: return time_stretch(y.astype(np.float32)[None],sr,stretch_factor=(1/st).astype(np.float32),pitch_shift_in_semitones=np.zeros(len(y),np.float32),high_quality=True,preserve_formants=False)[0].astype(float),mp
    with tempfile.TemporaryDirectory() as d:
        k=np.unique(np.append(np.arange(0,len(y),int(.04*sr)),len(y)-1)); sf.write(d+'/a.wav',y.astype(np.float32),sr,subtype='FLOAT'); open(d+'/m','w').write(''.join(f'{i} {int(round(mp[i]))}\n' for i in k)); subprocess.run(['rubberband','-3','-q','-M',d+'/m','-t',repr(float((mp[-1]+1)/len(y))),d+'/a.wav',d+'/b.wav'],check=True,capture_output=True); z,_=sf.read(d+'/b.wav')
    n=int(mp[-1])+1; z=np.pad(z,(0,max(0,n-len(z))))[:n]; e=lambda v:np.sqrt(Z.suave(v**2,sr,.008)); a=np.interp(np.arange(n),mp,e(y))[::16]; b=e(z)[::16]; a,b=a-a.mean(),b-b.mean(); m=int(.03*sr/16); N=len(a) # sale unos 10 ms adelantado: se mide y se corrige
    j=(int(np.argmax([float((a[max(0,-k):N-max(0,k)]*b[max(0,k):N-max(0,-k)]).sum()) for k in range(-m,m+1)]))-m)*16; return (np.pad(z,(-j,0))[:n] if j<0 else np.pad(z[j:],(0,j))),mp
def lee_a(y,sr,vel): # lee la cinta a la velocidad vel(muestra): sube y baja tono y garganta a la vez. Sobremuestreado para que no aparezcan silbidos
    pos=np.concatenate([[0],np.cumsum(1/vel[:-1])]); n=int(pos[-1]); big=resample_poly(y,OS,1); u=np.interp(np.arange(n*OS)/OS,pos,np.arange(len(y))); z=map_coordinates(big,[u*OS],order=3,mode='nearest'); return resample_poly(z,1,OS),pos
def isla(x,sr,a,b,A,B,piso=-52): # donde empieza y acaba de verdad el sonido de estas palabras, colas incluidas (entre A y B)
    e=20*np.log10(np.sqrt(Z.suave(x[int(A*sr):int(B*sr)]**2,sr,.012))+1e-9); r=20*np.log10(np.sqrt((x[int(a*sr):int(b*sr)]**2).mean())+1e-9)+piso; i,j=int((a-A)*sr),int((b-A)*sr)-1; k=i
    while k>0 and e[k]>r: k-=16
    m=max(j,i)
    while m<len(e)-1 and e[m]>r: m+=16
    return A+max(0,k)/sr-.004,A+min(len(e)-1,m)/sr+.006
def coloca(z,pos,x0,st,sr): return lambda t:float(np.interp((t-x0)*st*sr,np.arange(len(pos)),pos))/sr
def tramo(x,sr,W,A,B,D,F,GE,mel): # W: palabras con fonemas y marcas; [A,B] hueco disponible en la grabacion; D: direccion; F: tamano de la voz (1.28 = 28 % mas aguda y pequena)
    a,b=isla(x,sr,W[0]['a'],W[-1]['b'],A,B); q=.12; x0=a-q; i0=int(round(x0*sr)); y=np.zeros(int((b-a+2*q)*sr)); s0,s1=max(0,i0),min(len(x),i0+len(y)); y[s0-i0:s1-i0]=x[s0:s1]
    n0,n1=int((q-.002)*sr),len(y)-int((q-.002)*sr); w=np.zeros(len(y)); w[n0:n1]=1; h=np.hanning(int(.008*sr)); y*=np.convolve(w,h/h.sum(),'same') # fuera de la isla, silencio
    gr=GE.get('grave',1) if D.get('piso') else 1; base=F*2**(D['t']*(gr if D['t']<0 else 1)/12); st=np.clip(base/D['v'],.6,3.); tr=x0+np.arange(len(y))/sr # tiempo en la grabacion de cada muestra
    if 'frena' in D: k,s,al=D['frena']; st=st*(1+(al-1)*np.clip((tr-W[k]['a'])/max(.05,(b-W[k]['a'])*.6),0,1))
    if 'alarga' in D: k,al=D['alarga']; p=W[k]['f'][W[k]['t']][1] if W[k]['t'] is not None else W[k]['a']; st=st*(1+(al-1)*loma(tr,p,W[k]['b'],.03,.03)) # se recrea en la palabra, desde la vocal fuerte
    if 'cola' in D: p,u,al=D['cola']; st=st*(1+(al-1)*loma(tr,p,u,.02,.02)); f=W[-1]['f'][-1]; st=st*(1-.18*loma(tr,f[1],W[-1]['b'],.01,.03)*(f[0]=='s')) # la ultima vocal, mas larga que las demas; la s que venga detras no, que silba
    p0,p1,sm=D.get('alza',(0,1,0)); to=GE.get('tono',0) if (D.get('piso') or 'actua' in GE) and 'nota' not in D and 'coro' not in D else 0; acento=lambda w:(w['f'][w['t']][1],w['f'][w['t']][2]) if w['t'] is not None else (w['a'],w['b']); FC=[w for w in W if w['m'].get('foco')]; alza=lambda t:to+sm*(.5-.5*np.cos(np.pi*np.clip((t-p0)/(p1-p0),0,1)))+sum(w['m']['foco']*loma(t,*acento(w),.10,.14) for w in FC) # foco (lo calcula interpreta.py): lo que hay que subir la palabra importante. alza: el final se queda en alto. tono (GENERAL): semitonos que se sube la voz sin encoger la garganta
    if to or sm or FC: st=st*2**(alza(tr)/12) # al subir, la cinta corre mas: se alarga antes para que dure lo mismo
    if 'nota' in D: # cantado: se alargan las vocales, no las consonantes
        v=np.zeros(len(y)); [v.__setitem__((tr>=f[1])&(tr<f[2]),1) for w in W for f in w['f'] if f[0] in VOC]; h=np.hanning(int(.03*sr)); v=np.convolve(v,h/h.sum(),'same'); st=1.25+v*max(0,(D['dura']*1.28-1.25*(b-a))/max(.02,v.sum()/sr))
    tm,c,_=mel; i=(tm>=a)&(tm<=b); c0=np.median(c[i]) if i.any() else 0
    def cinta(t): # velocidad de la cinta en semitonos, sin contar los trucos
        T=np.full(len(t),12*np.log2(base))+alza(t)+np.interp(t,tm,np.clip((c-c0)*(D['m']-1),-2.2*gr,GE.get('techo',2.6))) # la melodia de Enzo, un poco mas exagerada hacia arriba
        for w in W: T+=1.5*w['m']['sube']*loma(t,*acento(w),.10,.12)-1.4*gr*w['m']['baja']*loma(t,w['a'],w['b'],.06,.10)
        return T
    L=None
    if D.get('piso') and 'nota' not in D and 'coro' not in D: # la voz no se va a grave: por debajo del piso baja mucho menos. En lo cantado, el coro y las palabras con truco no se toca
        L=suelo(np.interp(tr,tm,c)+cinta(tr),12*np.log2(D['piso']/130),GE['blando'])
        for e in('frena','hondo','corre'):
            if e in D: k=D[e][0]; L*=1-loma(tr,W[k]['a'],W[k]['b'] if e=='hondo' else b+.2,.08,.08)
        L=None if 'frena' in D or L.max()<.25 else L; st=st if L is None else st*2**(L/12) # la cinta corre mas para subir el tono: ese trozo se alarga antes, para que dure lo mismo
    y,mp=estira(y,sr,st,L is not None or bool(to) or bool(FC) or any(k in D for k in('alarga','cola','alza'))); t=np.interp(np.arange(len(y)),mp,tr); T=cinta(t); g=np.zeros(len(y))
    if L is not None: T+=np.interp(t,tr,L)
    for w in W:
        if w['m']['fuerte']: g+=1.6*w['m']['fuerte']*rampa(t,w['a'],w['b'],.05)
    if 'frena' in D: k,s,al=D['frena']; p=W[k]['a']; u=np.clip((t-p)/max(.05,W[-1]['b']-p),0,1); T-=s*u**1.25 # se le acaban las pilas: cada vez mas lento y mas grave
    if 'corre' in D: k,s=D['corre']; T+=s*np.clip((t-W[k]['a'])/(b-W[k]['a']),0,1)**.9 # le da al boton de avance rapido
    if 'hondo' in D: k,s=D['hondo']; T-=s*loma(t,W[k]['a'],W[k]['b'],.05,.05)
    if 'tiembla' in D: k,s,hz=D['tiembla']; T+=s*(.6+np.sin(2*np.pi*hz*np.arange(len(y))/sr/base))*np.clip((t-W[k]['a'])/.06,0,1)*np.clip((b+.03-t)/.05,0,1) # la cinta patina, mas hacia arriba que hacia abajo: miedo, o una boca que mueve otro
    if 'crece' in D: g+=np.interp(t,[a,b],D['crece'])
    if 'nota' in D: # cantado: la cinta corrige el tono hasta la nota, llega desde abajo y vibra un poco al final
        r=np.clip((t-a)/(b-a),0,1); T=(D['nota']-69)*1.+12*np.log2(440/130)-np.interp(t,tm,c); o_=np.arange(len(y))/sr/base-np.interp(a,tr,mp)/sr/base; T=np.clip(T,-9,12)
    if GE.get('baile'): r=np.random.default_rng(int(W[0]['a']*1000)); o_=np.arange(len(y))/sr; T+=GE['baile']*sum(np.sin(2*np.pi*(f_*o_+r.random()))*k_ for f_,k_ in((.7,.6),(1.6,.5),(6.3,.18))) # el baile de una cinta de verdad: el tono nunca esta quieto
    if 'nota' in D: # segunda y tercera pasada: se mide lo que ha salido y se corrige hasta clavar la nota y la duracion
        for _ in range(3):
            z,pos=lee_a(y,sr,2**(T/12)); tm2,c2,ok=melodia(z,sr); ob=(D['nota']-69)+12*np.log2(440/130)-1.6*np.clip(1-(tm2-pos[int(np.interp(a,tr,mp))]/sr)/.16,0,1)**2; er=np.interp(pos/sr,tm2[ok],(ob-c2)[ok]); h=np.hanning(int(.05*sr)); T+=np.convolve(np.pad(er,len(h)//2,'edge'),h/h.sum(),'valid')[:len(T)]
        o_=np.arange(len(y))/sr; T+=.22*np.sin(2*np.pi*6.*o_)*np.clip((o_-np.interp(a,tr,mp)/sr)/.5-.6,0,1)
    z,pos=lee_a(y*db(g),sr,2**(T/12))
    ga=alza(tr)+GE.get('garganta',0)*np.maximum(0,cinta(tr)-alza(tr)-12*np.log2(F)) if 'coro' not in D and 'nota' not in D else 0*tr # en una persona la melodia mueve el tono, no la garganta: con GE['garganta'], esa parte se devuelve (se entiende mejor)
    if L is not None or np.abs(ga).max()>.25: z=garganta(z,sr,np.interp(np.interp(np.arange(len(z)),pos,t),tr,ga+(0 if L is None else L))) # y la garganta vuelve a su tamano: sube el tono, no cambia el personaje
    f=lambda q:float(np.interp(np.interp(q,tr,mp),np.arange(len(pos)),pos))/sr; i=max(0,int((f(a)-.004)*sr)); j=min(len(z),int((f(b)+.008)*sr)); z=z[i:j].copy(); k=int((.30 if 'nota' in D else .003)*sr); h=int(.012*sr) if 'nota' in D else k; z[:h]*=np.linspace(0,1,h); z[-k:]*=np.linspace(1,0,k)**(1.6 if 'nota' in D else 1); # lo cantado se apaga poco a poco
    return z,(lambda q:f(q)-i/sr)
def eco(sr,rt=1.15,lo=260,hi=3600,semilla=5): # cueva o plaza: paredes cercanas y una cola oscura
    r=np.random.default_rng(semilla); n=int(rt*1.3*sr); t=np.arange(n)/sr; c=r.standard_normal(n)*10**(-3*t/rt)*np.clip(t/.03,0,1); c=sosfiltfilt(butter(2,[lo,hi],'bp',fs=sr,output='sos'),c); c/=np.sqrt((c**2).sum())
    for d,g in((.021,.5),(.034,.42),(.052,.36),(.079,.28),(.113,.2)): c[int(d*sr)]+=g*.55
    return c/np.sqrt((c**2).sum())
def videojuego(y,sr): # estilo alternativo: pocos bits, pocas muestras y un altavoz pequeno, como una consola antigua
    n=len(y); y=sosfiltfilt(butter(4,5200,'lp',fs=sr,output='sos'),y); y=Z.compresor(y/Z.rms(y[np.abs(y)>.02])*.135,sr,-22,2.5); y=y/np.abs(y).max(); z=np.repeat(np.round(y[::4]*64)/64,4)[:n]; z=np.pad(z,(0,n-len(z)))*np.clip(np.sqrt(Z.suave(y**2,sr,.02))/.006,0,1)
    z=Z.ecualiza(sosfiltfilt(butter(2,[260,6000],'bp',fs=sr,output='sos'),z),sr,[(1500,4,.9),(3000,2,1)]); z=np.tanh(z*1.6)/1.6; return z/np.abs(z).max()*.8
