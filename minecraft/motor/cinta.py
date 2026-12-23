"""La voz como una cinta de casete: para actuar se acelera, se frena o se sube de volumen la grabacion entera, sin fabricar ni un sonido.
Es lo que hacen las voces de las referencias (tono y garganta suben a la vez). Retocar silaba a silaba dejaba la voz demasiado quieta y sonaba a robot (ver GUIA.md)."""
import re,numpy as np,parselmouth,voz as Z; from pedalboard import time_stretch; from scipy.signal import resample_poly,fftconvolve,butter,sosfiltfilt; from scipy.ndimage import map_coordinates
db=Z.db; VOC='aeiou'; OS=4
def lee_marcas(t): # '^!pueblo,' -> ('pueblo,', {sube,baja,fuerte})
    a,w=re.match(r'^([\^_!]*)(.*)$',t).groups(); return w,dict(sube=a.count('^'),baja=a.count('_'),fuerte=a.count('!'))
def loma(t,a,b,q0,q1): r=np.clip(np.minimum((t-(a-q0))/(q0+(b-a)*.45),((b+q1)-t)/(q1+(b-a)*.45)),0,1); return .5-.5*np.cos(np.pi*r)
def rampa(t,a,b,q): return np.clip((t-a)/q+1,0,1)*np.clip((b-t)/q+1,0,1)
def melodia(x,sr): # tono de la grabacion cada 5 ms, en semitonos sobre 130 Hz, sin huecos (los sonidos sordos se rellenan) y suavizado
    p=parselmouth.Sound(x.astype(float),sr).to_pitch_ac(time_step=.005,pitch_floor=70,pitch_ceiling=330,silence_threshold=.05,voicing_threshold=.55,octave_cost=.02,octave_jump_cost=.6,voiced_unvoiced_cost=.2); q=p.selected_array['frequency']; t=p.xs(); i=q>0; c=np.interp(t,t[i],12*np.log2(q[i]/130)); h=np.hanning(17); return t,np.convolve(np.pad(c,8,'edge'),h/h.sum(),'valid'),i
def estira(y,sr,st): # alarga sin cambiar el tono (Rubber Band R3). st: un numero, o una curva por muestra. Devuelve tambien donde ha quedado cada muestra (en muestras)
    if np.ndim(st)==0:
        z=y if abs(st-1)<.005 else time_stretch(y.astype(np.float32)[None],sr,stretch_factor=1/st,high_quality=True,preserve_formants=False)[0].astype(float); return z,np.arange(len(y))*float(st)
    z=time_stretch(y.astype(np.float32)[None],sr,stretch_factor=(1/st).astype(np.float32),pitch_shift_in_semitones=np.zeros(len(y),np.float32),high_quality=True,preserve_formants=False)[0].astype(float); return z,np.concatenate([[0],np.cumsum(st[:-1])])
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
    base=F*2**(D['t']/12); st=np.clip(base/D['v'],.6,3.); tr=x0+np.arange(len(y))/sr # tiempo en la grabacion de cada muestra
    if 'frena' in D: k,s,al=D['frena']; st=st*(1+(al-1)*np.clip((tr-W[k]['a'])/max(.05,(b-W[k]['a'])*.6),0,1))
    if 'nota' in D: # cantado: se alargan las vocales, no las consonantes
        v=np.zeros(len(y)); [v.__setitem__((tr>=f[1])&(tr<f[2]),1) for w in W for f in w['f'] if f[0] in VOC]; h=np.hanning(int(.03*sr)); v=np.convolve(v,h/h.sum(),'same'); st=1.25+v*max(0,(D['dura']*1.28-1.25*(b-a))/max(.02,v.sum()/sr))
    y,mp=estira(y,sr,st); t=np.interp(np.arange(len(y)),mp,tr); T=np.full(len(y),12*np.log2(base)); g=np.zeros(len(y))
    tm,c,_=mel; i=(tm>=a)&(tm<=b); c0=np.median(c[i]) if i.any() else 0; T+=np.interp(t,tm,np.clip((c-c0)*(D['m']-1),-2.2,2.6)) # la melodia de Enzo, un poco mas exagerada
    for w in W:
        M=w['m']; p,q_=(w['f'][w['t']][1],w['f'][w['t']][2]) if w['t'] is not None else (w['a'],w['b'])
        if M['sube']: T+=1.5*M['sube']*loma(t,p,q_,.10,.12)
        if M['baja']: T-=1.4*M['baja']*loma(t,w['a'],w['b'],.06,.10)
        if M['fuerte']: g+=1.6*M['fuerte']*rampa(t,w['a'],w['b'],.05)
    if 'frena' in D: k,s,al=D['frena']; p=W[k]['a']; u=np.clip((t-p)/max(.05,W[-1]['b']-p),0,1); T-=s*u**1.25 # se le acaban las pilas: cada vez mas lento y mas grave
    if 'corre' in D: k,s=D['corre']; T+=s*np.clip((t-W[k]['a'])/(b-W[k]['a']),0,1)**.9 # le da al boton de avance rapido
    if 'hondo' in D: k,s=D['hondo']; T-=s*loma(t,W[k]['a'],W[k]['b'],.05,.05)
    if 'crece' in D: g+=np.interp(t,[a,b],D['crece'])
    if 'nota' in D: # cantado: la cinta corrige el tono hasta la nota, llega desde abajo y vibra un poco al final
        r=np.clip((t-a)/(b-a),0,1); T=(D['nota']-69)*1.+12*np.log2(440/130)-np.interp(t,tm,c); o_=np.arange(len(y))/sr/base-np.interp(a,tr,mp)/sr/base; T=np.clip(T,-9,12)
    if GE.get('baile'): r=np.random.default_rng(int(W[0]['a']*1000)); o_=np.arange(len(y))/sr; T+=GE['baile']*sum(np.sin(2*np.pi*(f_*o_+r.random()))*k_ for f_,k_ in((.7,.6),(1.6,.5),(6.3,.18))) # el baile de una cinta de verdad: el tono nunca esta quieto
    if 'nota' in D: # segunda y tercera pasada: se mide lo que ha salido y se corrige hasta clavar la nota y la duracion
        for _ in range(3):
            z,pos=lee_a(y,sr,2**(T/12)); tm2,c2,ok=melodia(z,sr); ob=(D['nota']-69)+12*np.log2(440/130)-1.6*np.clip(1-(tm2-pos[int(np.interp(a,tr,mp))]/sr)/.16,0,1)**2; er=np.interp(pos/sr,tm2[ok],(ob-c2)[ok]); h=np.hanning(int(.05*sr)); T+=np.convolve(np.pad(er,len(h)//2,'edge'),h/h.sum(),'valid')[:len(T)]
        o_=np.arange(len(y))/sr; T+=.22*np.sin(2*np.pi*6.*o_)*np.clip((o_-np.interp(a,tr,mp)/sr)/.5-.6,0,1)
    z,pos=lee_a(y*db(g),sr,2**(T/12)); f=lambda q:float(np.interp(np.interp(q,tr,mp),np.arange(len(pos)),pos))/sr; i=max(0,int((f(a)-.004)*sr)); j=min(len(z),int((f(b)+.008)*sr)); z=z[i:j].copy(); k=int((.30 if 'nota' in D else .003)*sr); h=int(.012*sr) if 'nota' in D else k; z[:h]*=np.linspace(0,1,h); z[-k:]*=np.linspace(1,0,k)**(1.6 if 'nota' in D else 1); # lo cantado se apaga poco a poco
    return z,(lambda q:f(q)-i/sr)
def eco(sr,rt=1.15,lo=260,hi=3600,semilla=5): # cueva o plaza: paredes cercanas y una cola oscura
    r=np.random.default_rng(semilla); n=int(rt*1.3*sr); t=np.arange(n)/sr; c=r.standard_normal(n)*10**(-3*t/rt)*np.clip(t/.03,0,1); c=sosfiltfilt(butter(2,[lo,hi],'bp',fs=sr,output='sos'),c); c/=np.sqrt((c**2).sum())
    for d,g in((.021,.5),(.034,.42),(.052,.36),(.079,.28),(.113,.2)): c[int(d*sr)]+=g*.55
    return c/np.sqrt((c**2).sum())
def videojuego(y,sr): # estilo alternativo: pocos bits, pocas muestras y un altavoz pequeno, como una consola antigua
    n=len(y); y=sosfiltfilt(butter(4,5200,'lp',fs=sr,output='sos'),y); y=Z.compresor(y/Z.rms(y[np.abs(y)>.02])*.135,sr,-22,2.5); y=y/np.abs(y).max(); z=np.repeat(np.round(y[::4]*64)/64,4)[:n]; z=np.pad(z,(0,n-len(z)))*np.clip(np.sqrt(Z.suave(y**2,sr,.02))/.006,0,1)
    z=Z.ecualiza(sosfiltfilt(butter(2,[260,6000],'bp',fs=sr,output='sos'),z),sr,[(1500,4,.9),(3000,2,1)]); z=np.tanh(z*1.6)/1.6; return z/np.abs(z).max()*.8
