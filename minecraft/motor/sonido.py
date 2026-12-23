# Instrumentos y efectos sintetizados (numpy), comunes a todos los episodios
import numpy as np
SR=44100; rng=np.random.default_rng(7)
T=lambda d: np.arange(int(SR*d))/SR
hz=lambda m: 440*2**((m-69)/12)
def fft_filtro(x,lo=None,hi=None,o=2):
    X=np.fft.rfft(x,axis=0); f=np.fft.rfftfreq(len(x),1/SR); g=np.ones_like(f)
    if hi: g*=1/np.sqrt(1+(f/hi)**(2*o))
    if lo: g*=1/np.sqrt(1+(lo/np.maximum(f,1e-3))**(2*o))
    return np.fft.irfft(X*(g if x.ndim==1 else g[:,None]),len(x),axis=0)
def ruido(d,lo=None,hi=None): return fft_filtro(rng.standard_normal(int(SR*d)),lo,hi)
def pizz(m,d=.7,br=.5): # cuerda pulsada (Karplus-Strong)
    p=int(SR/hz(m)); b=rng.uniform(-1,1,p); b=np.convolve(b,np.ones(3)/3,'same')*br+b*(1-br)*.4; n=int(SR*d); y=np.empty(n); 
    for i in range(0,n,p):
        k=min(p,n-i); y[i:i+k]=b[:k]; b=.5*(b+np.roll(b,1))*.985
    return y*np.exp(-T(d)[:n]*4.5)
def celesta(m,d=1.3): f=hz(m);t=T(d); return (np.sin(2*np.pi*f*t+1.1*np.exp(-t*9)*np.sin(2*np.pi*f*4*t))+.25*np.sin(2*np.pi*f*3*t)*np.exp(-t*8))*np.exp(-t*3.6)*np.minimum(1,t*600)
def bajo(m,d=.32): f=hz(m);t=T(d); return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*np.exp(-t*5)*np.minimum(1,t*300)
def tuba(m,d=.4): f=hz(m);t=T(d); return sum(np.sin(2*np.pi*f*k*t)/k**1.4 for k in range(1,7))*np.minimum(1,t*45)*np.exp(-t*4.5)*.6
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
    n=int(SR*d); ir=np.stack([rng.standard_normal(n),rng.standard_normal(n)],1)*np.exp(-np.arange(n)/SR*4.6/d)[:,None]; ir=fft_filtro(ir,200,5200); ir/=np.sqrt((ir**2).sum(0)); m=N+n; return np.fft.irfft(np.fft.rfft(x,m,axis=0)*np.fft.rfft(ir,m,axis=0),m,axis=0)[:N]*g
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
