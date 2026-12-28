# Instrumentos y efectos sintetizados (numpy): vienen del motor de Tuga (minecraft/motor)
import numpy as np
from scipy.fft import rfft,irfft,next_fast_len
SR=44100; rng=np.random.default_rng(7)
T=lambda d: np.arange(int(SR*d))/SR
hz=lambda m: 440*2**((m-69)/12)
def fft_filtro(x,lo=None,hi=None,o=2):
    n=next_fast_len(len(x),True); X=rfft(x,n,axis=0); f=np.arange(n//2+1)*SR/n; g=np.ones_like(f) # con una longitud comoda, cinco veces mas rapido
    if hi: g*=1/np.sqrt(1+(f/hi)**(2*o))
    if lo: g*=1/np.sqrt(1+(lo/np.maximum(f,1e-3))**(2*o))
    return irfft(X*(g if x.ndim==1 else g[:,None]),n,axis=0)[:len(x)]
def ruido(d,lo=None,hi=None): return fft_filtro(rng.standard_normal(int(SR*d)),lo,hi)
def pizz(m,d=.7,br=.5): # cuerda pulsada (Karplus-Strong)
    p=int(SR/hz(m)); b=rng.uniform(-1,1,p); b=np.convolve(b,np.ones(3)/3,'same')*br+b*(1-br)*.4; n=int(SR*d); y=np.empty(n); 
    for i in range(0,n,p):
        k=min(p,n-i); y[i:i+k]=b[:k]; b=.5*(b+np.roll(b,1))*.985
    return y*np.exp(-T(d)[:n]*4.5)
def celesta(m,d=1.3): f=hz(m);t=T(d); return (np.sin(2*np.pi*f*t+1.1*np.exp(-t*9)*np.sin(2*np.pi*f*4*t))+.25*np.sin(2*np.pi*f*3*t)*np.exp(-t*8))*np.exp(-t*3.6)*np.minimum(1,t*600)
def bajo(m,d=.32): f=hz(m);t=T(d); return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*np.exp(-t*5)*np.minimum(1,t*300)
def tuba(m,d=.4): f=hz(m);t=T(d); return sum(np.sin(2*np.pi*f*k*t)/k**1.4 for k in range(1,7))*np.minimum(1,t*45)*np.exp(-t*4.5)*.6*np.clip((d-t)/.05,0,1)
def campana(f,d=5): t=T(d); return sum(a*np.sin(2*np.pi*f*r*t+r)*np.exp(-t*k) for r,a,k in[(.5,.8,.55),(1,1,.8),(1.19,.7,1.1),(1.5,.45,1.4),(2,.75,1.6),(2.52,.35,2.4),(2.67,.3,2.7),(3.01,.3,3),(4.17,.22,4.2),(5.43,.14,6)])*np.minimum(1,t*900)+np.pad(ruido(.05,800,7000)*np.exp(-T(.05)*70),(0,len(t)-int(SR*.05)))*.7
def golpe(): t=T(1.3); return np.sin(2*np.pi*np.cumsum(95*np.exp(-t*7)+38)/SR)*np.exp(-t*3.2)+ruido(1.3,None,220)*np.exp(-t*9)*1.6
def pop(f): t=T(.16); return np.sin(2*np.pi*np.cumsum(f*(1+1.1*np.exp(-t*55)))/SR)*np.exp(-t*27)
def tic(k=1): t=T(.09); return (np.sin(2*np.pi*2100*k*t)*np.exp(-t*120)+.6*np.sin(2*np.pi*820*k*t)*np.exp(-t*70)+ruido(.09,2500)*np.exp(-t*260)*.6)
def masca():
    y=np.zeros(int(SR*.24))
    for _ in range(11): i=int(rng.uniform(0,.16)*SR); g=ruido(.03,900,5200)*np.exp(-T(.03)*150)*rng.uniform(.3,1); y[i:i+len(g)]+=g
    return y*1.5+np.pad(pop(190)*.5,(0,len(y)))[:len(y)]
def soplo(d=.3,a=400,b=5000): n=ruido(d); t=np.linspace(0,1,len(n)); lo=fft_filtro(n,a,b); return lo*np.sin(np.pi*t)**2*1.2
def polvo():
    y=ruido(.9,150,2600)*np.exp(-T(.9)*6)*1.6
    for i in range(12): s=int((.05+i*.045)*SR); c=celesta(84+[0,3,7,10,14][i%5]-i//3,.5)*.16; e=min(len(y),s+len(c)); y[s:e]+=c[:e-s]
    return y
def caida(): t=T(.55); return np.sin(2*np.pi*np.cumsum(1500-1500*t*1.15+25*np.sin(2*np.pi*22*t))/SR)*np.minimum(1,t*60)*np.exp(-t*2)*.5
def bote(): t=T(.28); return np.sin(2*np.pi*np.cumsum(150+240*np.exp(-t*20)+40*np.sin(2*np.pi*14*t))/SR)*np.exp(-t*13)
def crepita(d): 
    y=ruido(d,500,6000)*.02
    for _ in range(int(d*26)): i=rng.integers(0,len(y)-90); y[i:i+60]+=rng.uniform(-1,1)*np.exp(-np.arange(60)/9)*.6
    return y
def rasca(): t=T(.34); n=ruido(.34,600,5000); return n*np.abs(np.sin(2*np.pi*(9*t-10*t*t)))*np.exp(-t*3)*1.5
def rapido():
    y=np.zeros(int(SR*2.3)); s=0
    while s<2.15: c=tic(1+.25*(int(s*20)%2)); i=int(s*SR); y[i:i+len(c)]+=c[:len(y)-i]*.7; s+=.155-.05*np.sin(np.pi*s/2.2)
    return y
def pajarito(): 
    y=np.zeros(int(SR*.5))
    for k,(s,f) in enumerate([(0,3100),(.11,3700),(.2,3300)]): t=T(.09); c=np.sin(2*np.pi*np.cumsum(f+900*np.sin(np.pi*t/.09))/SR)*np.sin(np.pi*t/.09)**2; i=int(s*SR); y[i:i+len(c)]+=c*.5
    return y
def pasos():
    y=np.zeros(int(SR*1.9)); s=0
    while s<1.8: c=ruido(.05,150,1500)*np.exp(-T(.05)*90)*rng.uniform(.5,1); i=int(s*SR); y[i:i+len(c)]+=c[:len(y)-i]; s+=rng.uniform(.05,.1)
    return y*1.5
def caracol(): t=T(1.2); w=np.sin(2*np.pi*np.cumsum(300+150*np.sin(2*np.pi*5.5*t)+140*t)/SR)*np.sin(np.pi*t/1.2)*.35; return w+ruido(1.2,900,3500)*np.sin(np.pi*t/1.2)**2*.10
def latido():
    y=np.zeros(int(SR*2.6))
    for s in(0,.24,.95,1.19,1.8,2.04): t=T(.25); c=np.sin(2*np.pi*np.cumsum(70*np.exp(-t*12)+42)/SR)*np.exp(-t*14); i=int(s*SR); y[i:i+len(c)]+=c
    return y*1.3
def riser(): t=T(.75); return ruido(.75,700,8000)*(t/.75)**3*.8+np.sin(2*np.pi*np.cumsum(220+900*(t/.75)**2)/SR)*(t/.75)**2*.25
def misterio():
    y=np.zeros(int(SR*3.2)); t=T(3.2); y+=(np.sin(2*np.pi*hz(38)*t)+.5*np.sin(2*np.pi*hz(45)*t)+.3*np.sin(2*np.pi*hz(39)*t))*np.sin(np.pi*t/3.2)*.35
    for s,m in[(0,74),(.3,77),(.6,81),(.9,80),(1.5,73)]: c=celesta(m,1.5)*.5; i=int(s*SR); y[i:i+len(c)]+=c[:len(y)-i]
    return y
def rev(x,d,g,N): # reverberacion estereo de plaza
    n=int(SR*d); ir=np.stack([rng.standard_normal(n),rng.standard_normal(n)],1)*np.exp(-np.arange(n)/SR*4.6/d)[:,None]; ir=fft_filtro(ir,200,5200); ir/=np.sqrt((ir**2).sum(0)); m=next_fast_len(N+n,True); return irfft(rfft(x,m,axis=0)*rfft(ir,m,axis=0),m,axis=0)[:N]*g
# ---- voces y bichos ----
def garganta(f0,forms,d,aire=.05,rough=0): # sierra + formantes que se mueven; f0 y forms son listas de puntos
    t=T(d); k=np.linspace(0,1,len(t)); f=np.interp(k,np.linspace(0,1,len(f0)),f0); f=f*(1+rough*np.interp(t,np.arange(0,d+.03,.03),rng.uniform(-1,1,len(np.arange(0,d+.03,.03)))))
    ph=np.cumsum(f)/SR; s=2*(ph%1)-1+rng.standard_normal(len(t))*aire; n=2048; h=512; w=np.hanning(n); y=np.zeros(len(t)+n); fr=np.fft.rfftfreq(n,1/SR); x=np.pad(s,(0,n))
    for i in range(0,len(t),h):
        kk=min(1,i/len(t)); F=[np.interp(kk,np.linspace(0,1,len(forms)),[q[j] for q in forms]) for j in range(3)]; H=sum(a/(1+((fr-c)/b)**2) for c,b,a in zip(F,(90,120,170),(1,.6,.25))); y[i:i+n]+=np.fft.irfft(np.fft.rfft(x[i:i+n]*w)*H,n)
    return y[:len(t)]
A_=(750,1250,2500); O_=(450,820,2400); E_=(520,1750,2500); M_=(280,900,2200)
def bee(f=370,d=.6): t=T(d); return garganta([f,f*1.12,f*1.05,f*.92],[M_,E_,E_,E_],d,.08)*(.62+.38*np.sin(2*np.pi*8.5*t))*np.minimum(1,t*30)*np.minimum(1,(d-t)*9)
def bostezo(d=1.7,b=1.0): t=T(d); e=np.sin(np.pi*np.minimum(1,t/d)**.75)**.8; return garganta([88*b,120*b,172*b,150*b,105*b,72*b],[M_,O_,A_,A_,O_,M_],d,.22,.02)*e
def grunido(d=1.5): t=T(d); return garganta([52,60,66,58,50],[M_,O_,A_,O_,M_],d,.35,.10)*np.sin(np.pi*t/d)**.7
def suspiro(d=1.1): t=T(d); return garganta([130,112,86],[A_,O_,M_],d,.5)*np.sin(np.pi*(t/d)**.6)
def ronquido(g=1.0,d=1.9): # entra con vibracion y sale con silbidito
    t=T(d); n=fft_filtro(rng.standard_normal(len(t)),120*g,900*g); a=np.clip(np.sin(np.pi*np.clip(t/(d*.5),0,1)),0,1); m=(.5+.5*np.sign(np.sin(2*np.pi*np.cumsum((26-6*t/d)*(.75+.25*g))/SR)))
    s=np.sin(2*np.pi*np.cumsum(620*g+130*g*np.sin(np.pi*np.clip((t-d*.55)/(d*.4),0,1)))/SR)*np.sin(np.pi*np.clip((t-d*.55)/(d*.42),0,1))**2*.10; return n*a*fft_filtro(m,None,160)*1.0+s
def blabla(d=1.25):
    y=np.zeros(int(SR*d)); s=0
    while s<d-.12: q=.075; c=garganta([rng.uniform(290,430)]*2,[[A_,E_,O_][rng.integers(3)]]*2,q)*np.hanning(int(SR*q)); i=int(s*SR); y[i:i+len(c)]+=c; s+=.088
    return y
def shh(d=.6): t=T(d); return ruido(d,2600,9000)*np.sin(np.pi*(t/d)**.6)**1.5
# ---- cosas ----
def zancada(): t=T(.9); return np.sin(2*np.pi*np.cumsum(58*np.exp(-t*8)+34)/SR)*np.exp(-t*5)*np.minimum(1,t*120)+ruido(.9,None,150)*np.exp(-t*8)*1.2
def boing(): t=T(.45); return np.sin(2*np.pi*np.cumsum(190+150*t/.45+46*np.sin(2*np.pi*17*t)*np.exp(-t*4))/SR)*np.exp(-t*7)*np.minimum(1,t*200)
def bonk(): t=T(.28); return (np.sin(2*np.pi*410*t)+.6*np.sin(2*np.pi*655*t)+.3*np.sin(2*np.pi*1010*t))*np.exp(-t*24)+np.sin(2*np.pi*np.cumsum(180*np.exp(-t*18)+70)/SR)*np.exp(-t*14)
def caer(): t=T(.4); return ruido(.4,60,900)*np.exp(-t*16)*1.3+np.sin(2*np.pi*np.cumsum(90*np.exp(-t*14)+45)/SR)*np.exp(-t*12)
def temblor(d=1.0): t=T(d); return ruido(d,30,130)*np.sin(np.pi*t/d)*2
def crujido(d=1.1):
    y=np.zeros(int(SR*d)); s=0
    while s<d-.05: g=ruido(.03,300,1500)*np.exp(-T(.03)*160); i=int(s*SR); y[i:i+len(g)]+=g*np.sin(np.pi*s/d); s+=.022+.03*abs(np.sin(s*5))
    return y
def grillo(): t=T(1.4); return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*((t%.7)<.28)*.3
def chirr(): t=T(.26); return np.sin(2*np.pi*np.cumsum(900+420*t/.26+60*np.sin(2*np.pi*31*t))/SR)*np.sin(np.pi*t/.26)**2*.4
def dados():
    y=np.zeros(int(SR*.6))
    for s in(0,.11,.19,.25,.29,.32): c=(np.sin(2*np.pi*1500*T(.03))+ruido(.03,1500))*np.exp(-T(.03)*190); i=int(s*SR); y[i:i+len(c)]+=c*(1-s*1.6)
    return y
def pagina(): return soplo(.3,1500,8000)*.8
def murmullo(d=1.6): return sum(np.pad(garganta([rng.uniform(110,240)]*3,[A_,O_,E_],.5)*np.hanning(int(SR*.5)),(int(SR*s),0))[:int(SR*d)] if False else np.concatenate([np.zeros(int(SR*s)),garganta([rng.uniform(120,250),rng.uniform(120,250)],[A_,O_],.4)*np.hanning(int(SR*.4)),np.zeros(int(SR*d))])[:int(SR*d)] for s in np.linspace(0,d-.45,7))
def cascabel(d=.12): t=T(d); return (ruido(d,5200,12000)*.8+np.sin(2*np.pi*6300*t)*.25+np.sin(2*np.pi*7900*t)*.2)*np.exp(-t*30)
def aparece(): t=T(1.5); return ruido(1.5,40,260)*np.minimum(1,t/.5)*np.exp(-np.maximum(0,t-.5)*3)*2+garganta([48,56,50],[M_,O_,M_],1.5,.3,.05)*np.sin(np.pi*t/1.5)*.8
def caja(m,d=1.9): f=hz(m);t=T(d); return (np.sin(2*np.pi*f*t)+.30*np.sin(2*np.pi*f*3.0*t)*np.exp(-t*7)+.14*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*16))*np.exp(-t*2.6)*np.minimum(1,t*900)
def colchon(ms,d): # acorde suave de cuerda
    t=T(d); return sum(sum(np.sin(2*np.pi*hz(m)*k*(1+.0016*np.sin(2*np.pi*(4.7+.3*j)*t))*t+j)/k**1.9 for k in range(1,6)) for j,m in enumerate(ms))*np.minimum(1,t/.35)*np.minimum(1,(d-t)/.35)
# ---- mas instrumentos ----
def junta(d,cosas): # varios sonidos en un mismo trozo: [(segundo, sonido, volumen)]
    y=np.zeros(int(SR*d))
    for s,x,g in cosas:
        i=int(s*SR); k=min(len(x),len(y)-i)
        if k>0: y[i:i+k]+=x[:k]*g
    return y
def silba(m,d,desde=None): # silbido humano, con su vibrato y un poco de aire
    t=T(d); s=m+(0 if desde is None else (desde-m)*np.exp(-t*26)); f=hz(s)*(1+.0065*np.sin(2*np.pi*5.4*t)*np.clip((t-.16)/.25,0,1)); e=np.minimum(1,t/.05)*np.clip((d-t)/.10,0,1); return (np.sin(2*np.pi*np.cumsum(f)/SR)+.05*np.sin(4*np.pi*np.cumsum(f)/SR)+ruido(d,hz(m)*.8,hz(m)*1.3)*.10)*e*.6
def guitarra(m,d=1.6): # guitarra electrica con palanca de vibrato y eco corto
    x=pizz(m,d+.1,.25)+.5*pizz(m+12,d+.1,.2); t=T(d); x=np.interp(np.arange(len(t))+np.sin(2*np.pi*5.2*t)*SR*.00022*np.clip(t/.2,0,1),np.arange(len(x)),x); x=np.tanh(x*1.6)*np.exp(-t*.4); e=int(.13*SR); y=x.copy(); y[e:]+=x[:-e]*.30; y[2*e:]+=x[:-2*e]*.12; return y
def clarinete(m,d=.25): f=hz(m);t=T(d); return sum(np.sin(2*np.pi*f*k*t)*a for k,a in((1,1),(2,.12),(3,.42),(5,.20),(7,.09)))*np.minimum(1,t/.018)*np.clip((d-t)/.03,0,1)*.45
def trompeta(m,d=.3): f=hz(m)*(1-.012*np.exp(-T(d)*40));t=T(d);ph=2*np.pi*np.cumsum(f)/SR; e=np.minimum(1,t/.03)*np.clip((d-t)/.04,0,1)*(.75+.25*np.exp(-t*8)); return sum(np.sin(ph*k)*(e**(1+k*.22))/k**.95 for k in range(1,9))*.34
def tambor(): t=T(.16); return ruido(.16,900,7500)*np.exp(-t*30)+.8*np.sin(2*np.pi*np.cumsum(190+90*np.exp(-t*40))/SR)*np.exp(-t*26)
def redoble(d,sube=1): # redoble de tambor que va creciendo
    y=np.zeros(int(SR*d)+4000); s=0
    while s<d-.03: c=ruido(.05,900,7000)*np.exp(-T(.05)*70)*rng.uniform(.75,1); i=int(s*SR); y[i:i+len(c)]+=c*(.25+.75*(s/d)**1.4 if sube else 1); s+=.036
    return y[:int(SR*d)]
def platillo(d=1.6): t=T(d); return ruido(d,5200,15000)*np.exp(-t*3.2)*np.minimum(1,t*400)
# ---- mas efectos ----
def risa(tonos,d=1.1): # ja-ja-ja de uno o varios
    y=np.zeros(int(SR*d))
    for v,f in enumerate(tonos):
        s=.03*v
        while s<d-.16: c=garganta([f*1.08*(1-.25*s/d),f*.86*(1-.25*s/d)],[A_,A_],.12,.3)*np.hanning(int(SR*.12)); i=int(s*SR); y[i:i+len(c)]+=c; s+=.15+.012*v
    return y
def guija(k=1): return pop(rng.uniform(420,900)*k)*.6+ruido(.16,900,4200)*np.exp(-T(.16)*70)*.7
def piedra(): # se va volviendo de piedra: crujidos cada vez mas juntos y un golpe sordo
    y=junta(1.5,[(s,guija(.7),.25+.75*s/.7) for s in .72*np.sort(rng.random(22))**.7]); return y+junta(1.5,[(.72,zancada(),1.1),(.72,bonk(),.55)])
def rompe(): return junta(1.4,[(0,golpe(),.8),(0,ruido(.5,250,4200)*np.exp(-T(.5)*11),1.5)]+[(s,guija(),.9*(1-s/1.3)) for s in .1+1.1*rng.random(20)**1.6])
def arena(): t=T(.7); return ruido(.7,2200,9000)*np.interp(t,np.arange(0,.72,.012),rng.uniform(.1,1,60))*np.sin(np.pi*t/.7)
def rueda(): return junta(1.0,[(s,chirr(),.7) for s in(0,.30,.60)]+[(0,ruido(1.0,60,260)*np.sin(np.pi*T(1.0)),1.2)])
def olas(d=2.6): t=T(d); e=np.sin(np.pi*(t/d)**.7)**1.6; return ruido(d,150,900)*e+ruido(d,1200,6000)*e**2.2*.55
def gaviota():
    def g(d,f): t=T(d); f0=f*(1+.22*np.sin(np.pi*np.minimum(1,t/d*1.5))); ph=2*np.pi*np.cumsum(f0)/SR; return (np.sin(ph)+.7*np.sin(2*ph)+.35*np.sin(3*ph))*np.sin(np.pi*t/d)**.7*(.75+.25*np.sin(2*np.pi*34*t))
    return junta(1.35,[(0,g(.42,820),1),(.47,g(.30,900),.8),(.80,g(.26,880),.6),(1.08,g(.22,840),.4)])
def humedo(d,a,b,vib=17): # lenguetazo o sorbo: ruido que sube de tono, con babas
    t=T(d); n=ruido(d,80,9000); f=a*(b/a)**(t/d); ph=2*np.pi*np.cumsum(f)/SR; return fft_filtro((n*np.sin(ph)*2.2+np.sin(ph)*.25)*(.55+.45*np.sin(2*np.pi*vib*t)),180,5200)*np.sin(np.pi*(t/d)**.8)
def relame(): return junta(.75,[(0,humedo(.42,420,1500),1),(.44,humedo(.26,900,420,24),.7)])
def sorbo(): return junta(.8,[(0,humedo(.6,500,2600,30),1),(.62,pop(300),.9)])
def lametazo(): return junta(.7,[(0,humedo(.55,260,980,11),1.1),(.52,pop(420),.7)])
def gulp(): t=T(.24); return np.sin(2*np.pi*np.cumsum(420*np.exp(-t*9)+95)/SR)*np.sin(np.pi*t/.24)**.6+np.pad(pop(210)*.6,(0,len(t)))[:len(t)]
def mascalento(): return junta(1.5,[(s,masca(),1) for s in(0,.48,.96)]+[(s+.02,bonk(),.10) for s in(0,.48,.96)])
def metralla(): return junta(1.1,[(i*.075,masca(),.7+.03*i) for i in range(12)])
def timbre(f=2093): t=T(1.0); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6)+.3*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*14))*np.exp(-t*4.5)*np.minimum(1,t*900)
def brillo(): return junta(1.1,[(i*.055,celesta(m,.9),1-.08*i) for i,m in enumerate((84,88,91,96,100))])
def loza(): t=T(.22); f=rng.uniform(.95,1.06); return (np.sin(2*np.pi*2350*f*t)+.7*np.sin(2*np.pi*3710*f*t)+.4*np.sin(2*np.pi*6100*f*t))*np.exp(-t*30)
def bombilla(): return junta(1.0,[(0,tic(1.3),.8),(.03,timbre(1760),1),(.03,np.sign(np.sin(2*np.pi*100*T(.22)))*np.exp(-T(.22)*9),.10)])
def susto(): return junta(1.7,[(0,golpe(),1),(0,colchon((38,39,45,46),1.6)*np.exp(-T(1.6)*1.6),.35)])
def ventisca(d=1.7): t=T(d); n=ruido(d,300,2200); f=620+190*np.sin(2*np.pi*.7*t+1); return n*np.sin(np.pi*t/d)*.8+fft_filtro(ruido(d,None,60)*30*np.sin(2*np.pi*np.cumsum(f)/SR),400,1100)*np.sin(np.pi*t/d)**2*.10
def engranaje(ss): return junta(ss[-1]+.4,[(s,tic(.42),1) for s in ss])
def miro(): return junta(.8,[(0,engranaje([i*.045 for i in range(9)]),.8),(.40,caer(),.9)])
def frenazo(): return junta(1.5,[(0,engranaje([0,.06,.13,.22,.34,.50,.70]),1),(.72,golpe(),.8),(.72,bonk(),.5)])
def lluvia(d=.75): t=T(d); return ruido(d,1400,8500)*np.sin(np.pi*t/d)**.5*np.interp(t,np.arange(0,d+.02,.01),rng.uniform(.5,1,len(np.arange(0,d+.02,.01))))
def pico(): t=T(.10); return (np.sin(2*np.pi*930*t)+.6*np.sin(2*np.pi*1720*t))*np.exp(-t*70)+ruido(.10,1500,6000)*np.exp(-t*160)*.6
def soplido_g(d=1.1): t=T(d); return ruido(d,120,900)*np.sin(np.pi*(t/d)**.5)*1.3+ruido(d,900,5000)*np.sin(np.pi*(t/d)**.5)**2*.5
def gota(): t=T(.13); return np.sin(2*np.pi*np.cumsum(700+1500*(t/.13)**2)/SR)*np.sin(np.pi*t/.13)**1.5
def tictac(): return junta(1.1,[(i*.27,tic(1.0 if i%2==0 else .74),1) for i in range(4)])
def respira(): return junta(1.3,[(0,soplo(.6,500,3500),1),(.68,soplo(.55,300,2200),.7)])
def gritos(d=1.1): # el pueblo entero: eeeh
    return sum(np.pad(garganta([f,f*1.28,f*1.12],[E_,A_,E_],d-.06*k%.3,.22,.02),(int(SR*(.02*k)),0))[:int(SR*(d-.35))]*1.0 for k,f in enumerate((170,205,240,310,365,420)))*np.sin(np.pi*T(d-.35)/(d-.35))**.6
def corazon(): return junta(.6,[(s,np.sin(2*np.pi*np.cumsum(70*np.exp(-T(.25)*12)+42)/SR)*np.exp(-T(.25)*14),g) for s,g in((0,1),(.20,.8))])
def parpadeo(): return junta(.4,[(0,pop(880),.8),(.075,pop(520),1)])
def cohete(): 
    t=T(.42); s=np.sin(2*np.pi*np.cumsum(620+1500*(t/.42)**1.6)/SR)*np.sin(np.pi*t/.42)**.7*.35; return junta(1.9,[(0,s,1),(.42,golpe(),.9),(.42,ruido(.6,700,7000)*np.exp(-T(.6)*8),1.0)]+[(x,ruido(.03,2500,9000)*np.exp(-T(.03)*150),.55*(1-(x-.5)/1.4)) for x in .5+1.2*rng.random(34)**1.4])
def tripas(d=1.1): t=T(d); return garganta([58,92,70,110,64],[O_,M_,O_,A_,M_],d,.10,.16)*np.sin(np.pi*t/d)**.7*(.6+.4*np.sin(2*np.pi*11*t))
def crac(): return junta(.6,[(0,ruido(.07,900,8000)*np.exp(-T(.07)*85),1.6),(.02,bonk(),.9),(.09,ruido(.06,1200,8000)*np.exp(-T(.06)*110),1.0),(.12,guija(1.4),.6)])
def duro(): return junta(1.0,[(s,bonk(),1) for s in(0,.34,.68)]+[(s+.01,pico(),.6) for s in(0,.34,.68)])
def matasuegras(d=.55): # el pito de cotillon que se desenrolla
    t=T(d); f=430+190*np.minimum(1,t/.12)-60*np.clip((t-d+.14)/.14,0,1); ph=np.cumsum(f)/SR; return fft_filtro((2*(ph%1)-1)*(.70+.30*np.sin(2*np.pi*38*t)),300,4200)*np.minimum(1,t*60)*np.clip((d-t)/.05,0,1)*.6
# ---- «Los desaparecidos» ----
def puf(): return junta(1.3,[(0,soplo(.34,300,4500),1.1),(0,pop(300),.45)]+[(.05+i*.05,celesta(m,.8),.17) for i,m in enumerate((88,93,96,100,105))]) # alguien se deshace en cubitos
def reaparece(): x=puf(); return junta(1.7,[(0,(x[:int(SR*.6)])[::-1],.9),(.42,brillo(),.8),(.42,pop(420),.5)])
def otrolado(): t=T(1.5); return junta(1.6,[(0,ruido(1.5,200,2600)*np.exp(-((t-.55)/.26)**2),.8),(.45,caer(),.5)]+[(.50+i*.06,celesta(m,1.0),.20) for i,m in enumerate((69,76,83,88))]) # abrir los ojos en el otro lado
def cortina(): return junta(.7,[(0,soplo(.5,900,7000),.5)]+[(i*.030,tic(.55+.045*i),.5) for i in range(17)]) # la cortinilla de cubos
def desliza(): return junta(.6,[(0,rasca(),.8),(.02,soplo(.5,500,3500),.6)])
def estallido(): return junta(1.5,[(0,rompe(),1),(0,golpe(),.6)])
def portazo(): return junta(.9,[(0,chirr(),.5),(.10,bonk(),1),(.10,golpe()[:int(SR*.7)],.7)])
def remolino(d=2.3): t=T(d); return ruido(d,350,3200)*np.sin(np.pi*(t/d)**.8)*(.55+.45*np.sin(2*np.pi*3.4*t))
def tiza(): return junta(.7,[(0,rasca(),1),(.34,rasca()[:int(SR*.2)],.7)])
def barre(): return junta(1.2,[(0,soplo(.36,1800,7500),1),(.60,soplo(.36,1500,6500),.9)])
def palma(k=1): return ruido(.09,700*k,5200)*np.exp(-T(.09)*55)
def aplauso(d=1.4): return junta(d,[(s,palma(rng.uniform(.8,1.5)),rng.uniform(.4,1)*np.sin(np.pi*s/d)**.6) for s in np.sort(rng.uniform(.02,d-.1,46))])
def palmada(): return junta(.5,[(s,palma(k),1) for s,k in((0,1),(.012,.7),(.022,1.3))]+[(0,bonk(),.35)]) # dieciocho manos a la frente
def llama_(): return junta(1.2,[(0,soplo(.55,180,1800),.9),(.05,crepita(1.1),1.2)])
def silbido(): return junta(1.1,[(0,silba(79,.20),1),(.24,silba(76,.20),1),(.48,silba(77,.42,74),1)]) # el que disimula
def tiembla(d=.95): return junta(d,[(i*.068,loza(),rng.uniform(.3,.7)) for i in range(13)])
def toc(): return junta(.3,[(0,tic(.5),.7),(0,bonk(),.55)])
def pasitos(): return pasos()[:int(SR*.55)]
# ---- el pueblo nuevo ----
def sierra(m,d=.3): # sintetizador: tres sierras un pelo desafinadas; los agudos se apagan antes, como un filtro que se cierra
    t=T(max(.12,d)); o=0
    for c,a in((-7,.8),(0,1),(8,.8)):
        f=hz(m)*2**(c/1200)
        for k in range(1,int(min(18,9500/f))+1): o=o+a*np.sin(2*np.pi*f*k*t+c*k)/k*np.exp(-t*(1.2+.75*k))
    return o*.30*np.minimum(1,t/.004)*np.clip((t[-1]-t)/.03,0,1)
def bombo(): t=T(.30); return np.sin(2*np.pi*np.cumsum(46+130*np.exp(-t*38))/SR)*np.exp(-t*11)*1.2+ruido(.30,1800,6000)*np.exp(-t*320)*.25
def charles(): t=T(.07); return ruido(.07,7000,15000)*np.exp(-t*62)
def pitido(d=.6): t=T(d); return (np.sin(2*np.pi*1000*t)+.10*np.sin(2*np.pi*2000*t))*np.minimum(1,t/.006)*np.clip((d-t)/.008,0,1) # el de tapar palabras
def gira(): return junta(1.1,[(s,tic(.8+.3*(i%3)/2),.5+.4*(i%2)) for i,s in enumerate(np.cumsum(np.linspace(.030,.085,16)))])
def giran(): return junta(1.0,[(0,soplo(.34,250,2600),1),(.27,caer(),.7),(.27,palma(.6),.35)]) # todo el pueblo se da la vuelta a la vez
def clac(): return junta(.8,[(0,bonk(),.8),(0,tic(.5),.8),(.02,np.sign(np.sin(2*np.pi*100*T(.3)))*np.exp(-T(.3)*9),.09),(.03,timbre(1318),.35)]) # interruptor grande
def motores(d=2.4): t=T(d); f=np.interp(t,[0,.5,d],[46,74,70]); ph=2*np.pi*np.cumsum(f)/SR; return (sum(np.sin(ph*k)/k for k in range(1,9))*(.8+.2*np.sin(2*np.pi*7*t))+ruido(d,200,1500)*.5+.18*np.sin(ph*6.02)*np.sin(2*np.pi*3*t))*np.minimum(1,t/.35)*np.clip((d-t)/.7,0,1)
def tela(): return junta(.7,[(0,soplo(.42,500,4200),1),(.05,ruido(.35,1500,6500)*np.hanning(int(SR*.35))*np.interp(T(.35),np.arange(0,.37,.02),rng.uniform(.2,1,19)),.6)])
def subida(d=1.4): t=T(d); return ruido(d,900,11000)*(t/d)**3.2*.9+np.sin(2*np.pi*np.cumsum(180+1500*(t/d)**2.4)/SR)*(t/d)**2.5*.28 # platillo al reves: lleva otra vez al principio
# ---- Krampus y la mina ----
def cencerro(): # cencerro grande, de bestia: dos golpes
    def g(k): t=T(.75); return (np.sign(np.sin(2*np.pi*398*k*t))*.30+np.sin(2*np.pi*398*k*t)*.6+np.sin(2*np.pi*587*k*t)*.75+np.sin(2*np.pi*1190*k*t)*.22*np.exp(-t*9))*np.exp(-t*6.5)*np.minimum(1,t*900)
    return fft_filtro(junta(1.1,[(0,g(1),1),(.21,g(1.012),.7)]),180,4200)
def picada(): t=T(.42); return junta(.6,[(0,(np.sin(2*np.pi*1870*t)+.7*np.sin(2*np.pi*2790*t)*np.exp(-t*6)+.4*np.sin(2*np.pi*4170*t)*np.exp(-t*14))*np.exp(-t*11)*np.minimum(1,t*900),.8),(0,caer(),.6),(.03,guija(1.3),.5),(.09,guija(1.7),.35)])
def picada_lejos(): return fft_filtro(junta(.7,[(0,picada(),1),(0,golpe()[:int(SR*.5)],.35)]),None,780)
def olfatea(): return junta(.62,[(s,ruido(.13,700+130*i,5200)*np.sin(np.pi*T(.13)/.13)**1.4,g) for i,(s,g) in enumerate(((0,.8),(.17,.9),(.34,1.1)))])
def olfatea_g(): return junta(1.2,[(s,ruido(d,140,1500)*np.sin(np.pi*(T(d)/d)**1.5)**1.2,g) for s,d,g in((0,.38,1),(.46,.55,1.2))]) # la puerta: una nariz de tres metros
def ruge(d=1.5): t=T(d); return garganta([62,96,84,52],[O_,A_,A_,O_],d,.25,.45)*np.sin(np.pi*(t/d)**.6)**.7+ruido(d,40,300)*np.sin(np.pi*t/d)*.5
def grune(d=.6): t=T(d); return garganta([88,72,58],[O_,M_,M_],d,.15,.40)*np.sin(np.pi*t/d)**.6
def cesta(): return junta(1.0,[(0,caer(),1),(0,bonk(),.5)]+[(.05+i*.055,rasca()[:int(SR*.06)],.7-.08*i) for i in range(6)]) # mimbre
def tose(): return junta(.7,[(s,ruido(.16,380,2600)*np.exp(-T(.16)*20)*np.minimum(1,T(.16)*300)+garganta([210,150],[A_,E_],.16,.3,.2)*np.exp(-T(.16)*16)*.5,g) for s,g in((0,1),(.24,.8),(.42,.5))])
def poff(): return junta(.6,[(0,soplo(.42,220,2400),1),(0,pop(150),.8)])
def llueven(): return junta(1.6,[(s,pop(rng.uniform(170,300)),rng.uniform(.4,.9)) for s in np.sort(rng.uniform(0,1.35,22))]) # polvorones rebotando en el suelo
def rayas(): return junta(1.2,[(i*.17,rasca()[:int(SR*.13)],1) for i in range(6)])
def puerta_no(): return junta(1.0,[(s,sum(sierra(m,.26) for m in(38,39,44)),1) for s in(0,.34)]+[(0,bonk(),.4)])
def puerta_si(): t=T(1.5); return junta(1.9,[(0,ruido(1.5,50,520)*np.sin(np.pi*(t/1.5)**.7)*np.interp(t,np.arange(0,1.55,.05),rng.uniform(.5,1,31)),1.3),(0,bonk(),.5),(.12,chirr(),.4),(1.2,golpe()[:int(SR*.6)],.5)])
def suspiro(): return junta(1.4,[(0,soplo(.5,500,3000),.6),(.5,soplo(.9,180,1300),1)])
def vagon(d=1.6): t=T(d); return ruido(d,70,460)*np.sin(np.pi*t/d)**.6+junta(d,[(s,tic(.6),.6) for s in np.arange(.05,d-.1,.21)])[:len(t)]
def mordisco(): return junta(.7,[(0,crac(),1),(.10,crac(),.7),(.22,guija(1.5),.5),(.31,guija(1.8),.35)])
def proyector(): return junta(.9,[(i*.052,tic(.5+.15*(i%2)),.7*(1-i/18)) for i in range(17)])
# ---- «Krampus»: cadenas, caramelo y la gigacueva ----
def eslabon(k=1): t=T(.24); return (np.sin(2*np.pi*2150*k*t)+.7*np.sin(2*np.pi*3480*k*t)+.4*np.sin(2*np.pi*5230*k*t))*np.exp(-t*26)*.5+ruido(.24,1800,8000)*np.exp(-t*60)*.8
def cadenas(d=1.0,n=11): return junta(d+.3,[(s,eslabon(rng.uniform(.75,1.2)),rng.uniform(.4,1)*np.sin(np.pi*(s+.05)/(d+.1))**.5) for s in np.sort(rng.uniform(0,d,n))])
def cadena_lejos(): return fft_filtro(cadenas(1.4,9),None,1500)
def arrastra(): return junta(2.4,[(0,cadenas(2.0,22),.8),(0,ruido(2.2,120,900)*np.hanning(int(SR*2.2))*np.interp(T(2.2),np.arange(0,2.25,.05),rng.uniform(.3,1,45)),.9)]) # una cadena por el suelo
def latigo(): return junta(.9,[(0,soplo(.20,900,7000),1),(.17,ruido(.05,1500,9000)*np.exp(-T(.05)*90),1.6),(.20,cadenas(.45,7),.9)])
def galope(d=.95,k=.19): return junta(d+.5,[(i*k,zancada(),.9-.2*(i%2)) for i in range(int(d/k))]+[(i*k+.03,eslabon(.8),.25) for i in range(int(d/k))]) # cuatro patas y las cadenas detras
def cristaliza(): return junta(1.3,[(i*.045,timbre(f)[:int(SR*.45)],.35+.05*i) for i,f in enumerate((1318,1480,1661,1865,2093,2349,2637,2960))]+[(.0,ruido(.42,3000,11000)*(T(.42)/.42)**2,.5),(.40,crac(),.35)]) # se va endureciendo
def tictic3(): return junta(1.4,[(i*.42,tic(1.2),.9) for i in range(3)])
def apaga(): t=T(.7); return np.sin(2*np.pi*np.cumsum(620*np.exp(-t*5)+40)/SR)*np.exp(-t*4)+np.sign(np.sin(2*np.pi*50*t))*np.exp(-t*9)*.12
def gotea(): return junta(1.1,[(0,gota(),1),(.36,gota(),.7),(.80,gota(),.9)])
def chapuzon(): return junta(.9,[(0,caer(),.7),(.02,ruido(.5,300,2600)*np.exp(-T(.5)*8),1),(.30,gota(),.6),(.48,gota(),.5)])
def cascada(d=2.2): t=T(d); return ruido(d,120,1400)*np.sin(np.pi*t/d)**.7*(.8+.2*np.sin(2*np.pi*3*t))
def maravilla(): return junta(2.6,[(0,platillo(2.2),.5)]+[(i*.05,celesta(m,1.6),.55-.02*i) for i,m in enumerate((67,71,74,79,83,86,91,95,98))])
def tripa_toc(): return junta(.4,[(0,golpe()[:int(SR*.3)],.8),(0,bonk(),.35)]) # llaman desde dentro de una barriga
def toctoc_r(): return junta(1.1,[(i*.062,tripa_toc()[:int(SR*.16)],.6+.4*(i%2)) for i in range(15)]) # Turbo, llamando
def ronca(d=2.2): t=T(d); return garganta([46,58,66,50],[O_,A_,A_,M_],d,.55,.55)*np.sin(np.pi*np.minimum(1,t/(d*.62)))**.8*(t<d*.62)+.5*ruido(d,300,1800)*np.where(t>d*.66,np.sin(np.pi*(t-d*.66)/(d*.34)),0)
def vitores(d=1.5): return junta(d+.2,[(0,gritos(1.1),1),(.15,aplauso(1.3),.6)])
# ---- los pocos efectos de los videos con la musica del canal: tienen que reconocerse a la primera y en un movil (scripts/mezcla_fondo.py) ----
def hierro(k=1.0,g=1.0): # un eslabon gordo contra otro: varios parciales que no casan, uno detras de otro
    t=T(.42); F=((610,.55,15),(1130,.8,17),(1790,1,19),(2620,.8,22),(3710,.55,28),(5300,.35,38)); x=sum(a*np.sin(2*np.pi*f*k*rng.uniform(.985,1.015)*t+rng.uniform(0,6))*np.exp(-t*q) for f,a,q in F)*.42
    return (x+ruido(.42,1500,9000)*np.exp(-t*120)*1.1+np.sin(2*np.pi*170*k*t)*np.exp(-t*40)*.5)*np.minimum(1,t/.0006)*g
def cadena_viene(): # la arrastra a tirones, cada vez mas cerca: clan... clan, clan... CLAN, y un ultimo tintineo
    c=[]
    for t0,g,n,k in((0,.50,6,1.10),(.40,.72,8,1.0),(.80,1.0,11,.90)):
        c+=[(t0,hierro(k*.82),g),(t0+.012,golpe()[:int(SR*.25)],g*.30)]+[(t0+.03+.30*q**1.3,hierro(k*rng.uniform(.95,1.45),rng.uniform(.25,.6)),g) for q in np.sort(rng.uniform(0,1,n))]+[(t0+.02,ruido(.30,900,5200)*np.sin(np.pi*T(.30)/.30)*np.interp(T(.30),np.linspace(0,.30,15),rng.uniform(.15,1,15)),g*.38)]
    return junta(1.75,c+[(1.30,hierro(1.25),.30),(1.39,hierro(1.5),.18)])
def cadena_corta(): return junta(.85,[(0,hierro(.85),1)]+[(.05+.36*q,hierro(rng.uniform(.95,1.5),rng.uniform(.3,.7)),1) for q in np.sort(rng.uniform(0,1,9))])
def apagon(): # se baja el automatico del pueblo: clonc, y el zumbido que se muere
    t=T(1.0); z=sum(np.sin(2*np.pi*np.cumsum(h*100*(.18+.82*np.exp(-t*3.6)))/SR+h)/h**.8 for h in range(1,12))*np.exp(-t*2.6)*np.minimum(1,t/.004); u=T(.3); clon=(np.sin(2*np.pi*310*u)+.8*np.sin(2*np.pi*730*u)*np.exp(-u*8)+.5*np.sin(2*np.pi*1370*u)*np.exp(-u*16))*np.exp(-u*18)+ruido(.3,700,6000)*np.exp(-u*90)*1.2
    return junta(1.1,[(0,clon,1),(.02,z,.34),(.13,clon,.45)])
def arranca(): # un tejado que se va entero: madera que cruje, se parte y vuela
    t=T(.34); cruj=ruido(.34,380,3600)*np.interp(t,np.linspace(0,.34,32),rng.uniform(.05,1,32))*(t/.34)**1.2
    return fft_filtro(junta(1.5,[(0,cruj,1.6),(.28,crac(),1.0),(.30,rompe(),.8),(.36,crac(),.7),(.33,ruido(.5,500,3600)*np.exp(-T(.5)*7),1.5),(.47,crac(),.5),(.42,soplo(.7,300,2600),.8)]),150,None)
def traga(): # un trago enorme: glu... y cae al fondo
    t=T(.34); y=np.sin(2*np.pi*np.cumsum(230+520*np.exp(-((t-.10)/.055)**2)+90*np.exp(-t*7))/SR)*np.sin(np.pi*np.minimum(1,t/.30))**.7*(t<.30)
    return junta(.95,[(0,y,1),(.02,humedo(.24,320,1200,24),.5),(.50,tripa_toc(),.8),(.50,pop(190),.6)])
def carameliza(): return junta(1.5,[(0,ruido(.55,2600,11000)*(T(.55)/.55)**2.2,.55)]+[(i*.052,timbre(f)[:int(SR*.5)],.30+.06*i) for i,f in enumerate((1175,1397,1568,1865,2093,2349,2794,3136))]+[(.50,crac(),.55),(.52,timbre(3136),.7)]) # sube como el hielo y se queda duro
def revienta(): return fft_filtro(junta(1.6,[(0,crac(),1.4),(.03,rompe(),.8),(.05,crac(),.8)]+[(.05+.9*q**1.5,timbre(rng.uniform(1900,4200))[:int(SR*.18)],.22*(1-q*.6)) for q in np.sort(rng.uniform(0,1,16))]),150,None) # el caramelo, hecho añicos
def lengua(): return junta(.9,[(0,humedo(.62,240,1500,13),1.2),(.05,humedo(.55,600,2600,21),.6),(.58,pop(360),.9),(.60,pop(520),.4)]) # el lameton de un bicho de cuatro metros
