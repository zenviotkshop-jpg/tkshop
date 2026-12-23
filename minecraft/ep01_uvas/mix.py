# Banda sonora sintetizada: musica + efectos colgados de los eventos del montaje (+ voz si existe). Uso: mix.py info.json salida.wav [voz.wav]
import numpy as np, wave, sys, json
SR=44100; I=json.load(open(sys.argv[1])); D=I['dur']; N=int(SR*D); rng=np.random.default_rng(7)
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
FX={'dong':(lambda:campana(116.5),.42),'polvo':(polvo,.55),'uva0':(lambda:pop(520),.5),'uva1':(lambda:pop(600),.5),'uva2':(lambda:pop(690),.5),'uva3':(lambda:pop(780),.5),'bote':(bote,.7),'grito':(caida,.45),'vinilo':(rasca,.4),'golpe':(golpe,.6),'fuuh':(lambda:soplo(.35),.45),'masca':(masca,.55),'rasca':(rasca,.35),'pasos':(pasos,.35),'caracol':(caracol,.5),'reloj_rapido':(rapido,.45),'gallo':(pajarito,.3),'tic':(tic,.8),'latido':(latido,.7),'riser':(riser,.5),'misterio':(misterio,.6)}
def pon(b,t,x,g=1,pan=0):
    i=int(t*SR)
    if i>=N or i<0: return
    j=min(N,i+len(x)); b[i:j,0]+=x[:j-i]*g*np.cos((pan+1)*np.pi/4)*1.2; b[i:j,1]+=x[:j-i]*g*np.sin((pan+1)*np.pi/4)*1.2
fx=np.zeros((N,2)); seco=np.zeros((N,2))
for t,n,g in I['ev']: f,k=FX[n]; pon(fx,t,f(),g*k,rng.uniform(-.25,.25) if n not in('dong','golpe','latido') else 0)
for a,b in I['planos'][1:-1]: pon(fx,a-.06,soplo(.16,900,7000),.16)
# ---- musica: re menor, 120 ppm (el tictac va a negras) ----
P=I['pal']; pi=[p[1] for p in P]; w=lambda s:next(p[1] for p in P if p[0].lower().startswith(s)); L=I['planos']
t_viejo=L[3][0]+.28; t_doce=L[4][0]; s0=next(e[0] for e in I['ev'] if e[1]=='vinilo'); t_alc=w('por'); t_masc=max(e[0] for e in I['ev'] if e[1]=='polvo'); t_tuga=w('yo'); t_antes=[p[1] for p in P if p[0]=='Y' or p[0]=='y'][-2]; t_final=L[-1][0]
b=.25; mus=np.zeros((N,2)); ac=[[50,57,62,65],[46,53,58,62],[43,50,55,58],[45,52,57,61]]
mel=[74,None,77,74,81,None,79,77, 74,None,70,74,77,None,74,None, 70,None,74,79,77,None,74,70, 73,None,76,79,81,None,76,None]
for k in range(int(D/b)):
    t=k*b; c=ac[(k//8)%4]; q=k%8
    if t>=t_final-.1: break
    tens=t>=t_antes-.05; vac=(t_viejo<t<t_doce-.05) or (t_masc<t<t_tuga-.05)
    if vac: continue
    if tens:
        if q%2==0 and t<L[-5][0]: pon(mus,t,tic(.8),.22); pon(mus,t,bajo(38,.4),.35)
        continue
    pon(mus,t,pizz(c[[0,2,1,3,2,1,3,2][q]]+12,.6),.42,-.3)
    if q in(0,3,4,6): pon(mus,t,bajo(c[0]-12),.34)
    if q%2==0: pon(mus,t,tic(1 if q%4==0 else .82),.13,.4)
    pon(mus,t,ruido(.05,6000)*np.exp(-T(.05)*70),.05 if q%2 else .09,.5)
    if t>1.9 and mel[k%32] and not(t_tuga<t<t_antes): pon(mus,t,celesta(mel[k%32]),.17,.25)
    if t_tuga<=t<t_antes and q%2==0: pon(mus,t,tuba(c[0]-(0 if q%4==0 else 5)),.33); q%4==2 and pon(mus,t,pizz(c[2]+12,.3),.3,.3)
    if t>t_doce and not(t_tuga<t<t_antes):
        if q in(0,4): tt=T(.22); pon(mus,t,np.sin(2*np.pi*np.cumsum(110*np.exp(-tt*30)+46)/SR)*np.exp(-tt*14),.5)
        if q in(2,6): pon(mus,t,ruido(.12,1200,8000)*np.exp(-T(.12)*32),.16)
# en el 2012 la musica suena como una radio vieja
i,j=int(s0*SR),int(t_alc*SR); rad=np.tanh(fft_filtro(mus[i:j].mean(1),500,2600,3)*3)*.42; mus[i:j]=np.stack([rad,rad],1); pon(fx,s0,crepita(t_alc-s0),.45); pon(fx,t_viejo+.1,crepita(max(.2,t_doce-t_viejo-.1)),.35)
# reverberacion de plaza
def rev(x,d,g): 
    n=int(SR*d); ir=np.stack([rng.standard_normal(n),rng.standard_normal(n)],1)*np.exp(-np.arange(n)/SR*4.6/d)[:,None]; ir=fft_filtro(ir,200,5200); ir/=np.sqrt((ir**2).sum(0)); m=N+n; return np.fft.irfft(np.fft.rfft(x,m,axis=0)*np.fft.rfft(ir,m,axis=0),m,axis=0)[:N]*g
mus+=rev(mus,1.3,.22); fx+=rev(fx,1.9,.26)
mix=mus*.85+fx*.62
if len(sys.argv)>3:
    v=wave.open(sys.argv[3]); x=np.frombuffer(v.readframes(v.getnframes()),np.int16).reshape(-1,v.getnchannels()).mean(1)/32768; assert v.getframerate()==SR; vz=np.zeros(N); vz[:min(N,len(x))]=x[:N]; vz/=np.abs(vz).max(); e=np.convolve(np.abs(vz),np.ones(6000)/6000,'same'); du=1-.6*np.clip(e/.06,0,1); mix=mus*.62*du[:,None]+fx*.5*(.45+.55*du)[:,None]+vz[:,None]*.85
tt=np.arange(N)/SR; mix*=np.clip((D-tt)/.35,0,1)[:,None]; mix=np.tanh(mix*1.25)/1.02; pk=np.abs(mix).max(); mix*=.89/pk
o=wave.open(sys.argv[2],'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); print('mezcla',round(D,2),'s pico',round(pk,2))
for a,bq in I['planos']: s=mix[int(a*SR):int(bq*SR)]; print(f'{a:.1f}:{20*np.log10(np.sqrt((s**2).mean())+1e-9):.0f}',end=' ')
