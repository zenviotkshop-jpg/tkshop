# Banda sonora sintetizada: musica + efectos colgados de los eventos del montaje (+ voz si existe). Uso: mix.py info.json salida.wav [voz.wav]
import numpy as np, wave, sys, json, os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from sonido import *
I=json.load(open(sys.argv[1])); D=I['dur']; N=int(SR*D)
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
_rev=rev; rev=lambda x,d,g:_rev(x,d,g,N)
mus+=rev(mus,1.3,.22); fx+=rev(fx,1.9,.26)
mix=mus*.85+fx*.62
if len(sys.argv)>3:
    v=wave.open(sys.argv[3]); x=np.frombuffer(v.readframes(v.getnframes()),np.int16).reshape(-1,v.getnchannels()).mean(1)/32768; assert v.getframerate()==SR; vz=np.zeros(N); vz[:min(N,len(x))]=x[:N]; vz/=np.abs(vz).max(); e=np.convolve(np.abs(vz),np.ones(6000)/6000,'same'); du=1-.6*np.clip(e/.06,0,1); mix=mus*.62*du[:,None]+fx*.5*(.45+.55*du)[:,None]+vz[:,None]*.85
tt=np.arange(N)/SR; mix*=np.clip((D-tt)/.35,0,1)[:,None]; mix=np.tanh(mix*1.25)/1.02; pk=np.abs(mix).max(); mix*=.89/pk
o=wave.open(sys.argv[2],'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); print('mezcla',round(D,2),'s pico',round(pk,2))
for a,bq in I['planos']: s=mix[int(a*SR):int(bq*SR)]; print(f'{a:.1f}:{20*np.log10(np.sqrt((s**2).mean())+1e-9):.0f}',end=' ')
